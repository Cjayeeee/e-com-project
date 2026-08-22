import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { nanoid } from "nanoid";
import { useDispatch } from "react-redux";
import { asyncsigninuser } from "../store/actions/userActions";
const Signin = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { register, handleSubmit } = useForm();

    const SigninHandler = (user) => {
        dispatch(asyncsigninuser(user));
        navigate("/");
    };
    return (
        <div className="mx-auto w-full max-w-md py-8">
            <div className="mb-8 text-center">
                <span className="v-eyebrow">Account</span>
                <h1 className="mt-2 text-display-lg text-ink">Welcome back.</h1>
                <p className="mt-2 text-body-md text-body">
                    Sign in to pick up where you left off.
                </p>
            </div>

            <form
                onSubmit={handleSubmit(SigninHandler)}
                className="w-full rounded-lg bg-canvas p-6 shadow-l2 sm:p-8"
            >
                <div className="flex flex-col gap-5">
                    <div>
                        <label className="v-label" htmlFor="signin-email">
                            Email
                        </label>
                        <input
                            id="signin-email"
                            {...register("email")}
                            className="v-input"
                            type="text"
                            placeholder="john@doe.doe"
                        />
                    </div>

                    <div>
                        <label className="v-label" htmlFor="signin-password">
                            Password
                        </label>
                        <input
                            id="signin-password"
                            {...register("password")}
                            className="v-input"
                            type="password"
                            placeholder="********"
                        />
                    </div>
                </div>

                <button className="v-btn v-btn-primary mt-7 w-full">
                    Signin User
                </button>
            </form>

            <p className="mt-6 text-center text-body-sm text-body">
                Don&apos;t have an account?{" "}
                <Link className="v-link" to="/signup">
                    Signup
                </Link>
            </p>
        </div>
    );
};

export default Signin;
