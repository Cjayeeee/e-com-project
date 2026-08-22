import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { nanoid } from "nanoid";
import { useDispatch } from "react-redux";
import { asyncsignupuser } from "../store/actions/userActions";
const Signup = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { register, handleSubmit } = useForm();

    const SignupHandler = (user) => {
        user.id = nanoid();
        user.isAdmin = false;
        user.cart = [];
        dispatch(asyncsignupuser(user));
        navigate("/signin");
    };
    return (
        <div className="mx-auto w-full max-w-md py-8">
            <div className="mb-8 text-center">
                <span className="v-eyebrow">Account</span>
                <h1 className="mt-2 text-display-lg text-ink">
                    Create an account.
                </h1>
                <p className="mt-2 text-body-md text-body">
                    It takes less than a minute to get started.
                </p>
            </div>

            <form
                onSubmit={handleSubmit(SignupHandler)}
                className="w-full rounded-lg bg-canvas p-6 shadow-l2 sm:p-8"
            >
                <div className="flex flex-col gap-5">
                    <div>
                        <label className="v-label" htmlFor="signup-username">
                            Username
                        </label>
                        <input
                            id="signup-username"
                            {...register("username")}
                            className="v-input"
                            type="text"
                            placeholder="john-doe"
                        />
                    </div>

                    <div>
                        <label className="v-label" htmlFor="signup-email">
                            Email
                        </label>
                        <input
                            id="signup-email"
                            {...register("email")}
                            className="v-input"
                            type="text"
                            placeholder="john@doe.doe"
                        />
                    </div>

                    <div>
                        <label className="v-label" htmlFor="signup-password">
                            Password
                        </label>
                        <input
                            id="signup-password"
                            {...register("password")}
                            className="v-input"
                            type="password"
                            placeholder="********"
                        />
                    </div>
                </div>

                <button className="v-btn v-btn-primary mt-7 w-full">
                    Signup User
                </button>
            </form>

            <p className="mt-6 text-center text-body-sm text-body">
                Already have an account?{" "}
                <Link className="v-link" to="/signin">
                    Signin
                </Link>
            </p>
        </div>
    );
};

export default Signup;
