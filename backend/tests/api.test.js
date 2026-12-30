// Run with: npm test
// Uses a temporary MongoDB in memory, so your real data is never touched.
// The first run downloads MongoDB, which can take a few minutes.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import request from "supertest";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "../app.js";
import User from "../models/User.js";
import Product from "../models/Product.js";

process.env.JWT_SECRET = "test-secret";

let memoryServer, userToken, adminToken, userId, productId;

const api = (method, path, token) => {
    const req = request(app)[method](`/api${path}`);
    return token ? req.set("Authorization", `Bearer ${token}`) : req;
};

const newProduct = {
    title: "Test Phone",
    price: 9999,
    description: "A phone",
    category: "Phones",
    image: "https://example.com/phone.jpg",
};

before(async () => {
    // TEST_MONGO_URI is optional. Point it at an empty database only.
    if (!process.env.TEST_MONGO_URI) {
        memoryServer = await MongoMemoryServer.create();
    }
    await mongoose.connect(process.env.TEST_MONGO_URI || memoryServer.getUri(), {
        dbName: "shopline_test",
    });
    await User.deleteMany();
    await Product.deleteMany();
    await User.init(); // wait for the unique email index
});

after(async () => {
    await mongoose.disconnect();
    await memoryServer?.stop();
});

test("register makes a normal user, even if isAdmin is sent", async () => {
    const res = await api("post", "/auth/register").send({
        username: "jay",
        email: "Jay@Test.com",
        password: "password123",
        isAdmin: true,
    });
    assert.equal(res.status, 201);
    assert.equal(res.body.user.isAdmin, false);
    assert.equal(res.body.user.email, "jay@test.com");
    assert.equal(res.body.user.password, undefined);
    userToken = res.body.token;
    userId = res.body.user.id;
});

test("the password is saved as a bcrypt hash", async () => {
    const user = await User.findById(userId).select("+password");
    assert.match(user.password, /^\$2[aby]\$10\$/);
});

test("register rejects a used email and a short password", async () => {
    const used = await api("post", "/auth/register").send({
        username: "jay2",
        email: "jay@test.com",
        password: "password123",
    });
    assert.equal(used.status, 409);
    const short = await api("post", "/auth/register").send({
        username: "jay3",
        email: "jay3@test.com",
        password: "123",
    });
    assert.equal(short.status, 400);
});

test("login works, and rejects wrong passwords and query objects", async () => {
    const login = (email, password) =>
        api("post", "/auth/login").send({ email, password });
    assert.equal((await login("jay@test.com", "password123")).status, 200);
    assert.equal((await login("jay@test.com", "wrong-password")).status, 401);
    assert.equal((await login({ $ne: null }, "password123")).status, 400);
    assert.equal((await api("post", "/auth/login")).status, 400);
});

test("private routes need a valid token", async () => {
    assert.equal((await api("get", "/auth/me")).status, 401);
    assert.equal((await api("get", "/cart", "bad-token")).status, 401);
    assert.equal((await api("get", "/auth/me", userToken)).status, 200);
});

test("only admins can create, edit and delete products", async () => {
    await User.create({
        username: "admin",
        email: "admin@test.com",
        password: "password123",
        isAdmin: true,
    });
    const login = await api("post", "/auth/login").send({
        email: "admin@test.com",
        password: "password123",
    });
    adminToken = login.body.token;

    assert.equal((await api("post", "/products").send(newProduct)).status, 401);
    const asUser = await api("post", "/products", userToken).send(newProduct);
    assert.equal(asUser.status, 403);

    const asAdmin = await api("post", "/products", adminToken).send(newProduct);
    assert.equal(asAdmin.status, 201);
    productId = asAdmin.body.id;

    const path = `/products/${productId}`;
    assert.equal((await api("patch", path, userToken).send({ price: 1 })).status, 403);
    assert.equal((await api("delete", path, userToken)).status, 403);

    const edit = await api("patch", path, adminToken).send({ price: 8999 });
    assert.equal(edit.body.price, 8999);
    assert.equal(edit.body.title, "Test Phone");
});

test("bad product data and ids give clear errors", async () => {
    const bad = await api("post", "/products", adminToken).send({ title: "x" });
    assert.equal(bad.status, 400);
    const text = await api("patch", `/products/${productId}`, adminToken).send({
        price: "abc",
    });
    assert.equal(text.status, 400);
    const empty = await api("patch", `/products/${productId}`, adminToken).send({
        title: "",
    });
    assert.equal(empty.status, 400);
    assert.equal((await api("get", "/products/not-an-id")).status, 400);
    const missing = new mongoose.Types.ObjectId();
    assert.equal((await api("get", `/products/${missing}`)).status, 404);
});

test("products come in pages with no repeats", async () => {
    await Product.insertMany(
        Array.from({ length: 7 }, (_, i) => ({ ...newProduct, title: `P${i}` }))
    );
    const one = (await api("get", "/products?page=1&limit=6")).body;
    const two = (await api("get", "/products?page=2&limit=6")).body;
    assert.equal(one.products.length, 6);
    assert.equal(one.hasMore, true);
    assert.equal(two.products.length, 2);
    assert.equal(two.hasMore, false);
    const ids = [...one.products, ...two.products].map((p) => p.id);
    assert.equal(new Set(ids).size, 8);
});

test("cart: add, add again, set quantity, remove", async () => {
    const add = () => api("post", "/cart", userToken).send({ productId });
    assert.equal((await add()).body[0].quantity, 1);
    const twice = (await add()).body;
    assert.equal(twice.length, 1);
    assert.equal(twice[0].quantity, 2);
    assert.equal(twice[0].product.title, "Test Phone");

    const path = `/cart/${productId}`;
    const set = await api("patch", path, userToken).send({ quantity: 5 });
    assert.equal(set.body[0].quantity, 5);
    for (const quantity of [0, -1, 1.5, "2", 100]) {
        const res = await api("patch", path, userToken).send({ quantity });
        assert.equal(res.status, 400, `quantity ${quantity}`);
    }
    // One user's cart must not show up for another user.
    assert.equal((await api("get", "/cart", adminToken)).body.length, 0);

    assert.equal((await api("delete", path, userToken)).body.length, 0);
});

test("two adds at the same time make only one cart item", async () => {
    const add = () => api("post", "/cart", userToken).send({ productId });
    await Promise.all([add(), add()]);
    const cart = (await api("get", "/cart", userToken)).body;
    assert.equal(cart.length, 1);
});

test("a deleted product disappears from carts", async () => {
    const del = await api("delete", `/products/${productId}`, adminToken);
    assert.equal(del.status, 204);
    assert.equal((await api("get", "/cart", userToken)).body.length, 0);
});

test("profile update keeps the password unless a new one is sent", async () => {
    const login = (password) =>
        api("post", "/auth/login").send({ email: "jay@test.com", password });

    const res = await api("patch", "/users/me", userToken).send({
        username: "jayant",
        password: "",
        isAdmin: true,
    });
    assert.equal(res.body.username, "jayant");
    assert.equal(res.body.isAdmin, false);
    assert.equal((await login("password123")).status, 200);

    await api("patch", "/users/me", userToken).send({ password: "new-password1" });
    assert.equal((await login("password123")).status, 401);
    assert.equal((await login("new-password1")).status, 200);
});

test("a deleted account's token stops working", async () => {
    assert.equal((await api("delete", "/users/me", userToken)).status, 204);
    assert.equal((await api("get", "/auth/me", userToken)).status, 401);
});
