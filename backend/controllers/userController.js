// PATCH /api/users/me
export const updateMe = async (req, res) => {
    const { username, email, password } = req.body ?? {};
    if (username !== undefined) req.user.username = username;
    if (email !== undefined) req.user.email = email;
    // An empty password box means "keep my current password".
    if (password) req.user.password = password;

    await req.user.save();
    await req.user.loadCart();
    res.json(req.user);
};

// DELETE /api/users/me
export const deleteMe = async (req, res) => {
    await req.user.deleteOne();
    res.status(204).end();
};
