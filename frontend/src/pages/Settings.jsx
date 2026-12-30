import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import {
    asyncdeleteuser,
    asynclogoutuser,
    asyncupdateuser,
} from "../store/actions/userActions";
const Settings = () => {
    const { user } = useSelector((state) => state.userReducer);
    const dispatch = useDispatch();
    const { register, handleSubmit, resetField } = useForm({
        defaultValues: {
            username: user?.username,
            email: user?.email,
            password: "",
        },
    });

    const UpdateHandler = async (updateduser) => {
        if (await dispatch(asyncupdateuser(updateduser))) resetField("password");
    };

    const DeleteHandler = () => {
        if (window.confirm("Delete your account? This cannot be undone.")) {
            dispatch(asyncdeleteuser());
        }
    };

    const LogoutHandler = () => {
        dispatch(asynclogoutuser());
    };
    return (
        <div className="mx-auto w-full max-w-2xl">
            <div className="mb-8">
                <span className="v-eyebrow">Account</span>
                <h1 className="mt-1 text-display-lg text-ink">Settings.</h1>
                <p className="mt-2 text-body-md text-body">
                    Manage your profile details and session.
                </p>
            </div>

            <form
                onSubmit={handleSubmit(UpdateHandler)}
                className="w-full rounded-lg bg-canvas p-6 shadow-l2 sm:p-8"
            >
                <h2 className="text-display-sm text-ink">Profile.</h2>
                <p className="mt-1 text-body-sm text-body">
                    These details are visible only to you.
                </p>

                <div className="my-6 h-px w-full bg-hairline" />

                <div className="flex flex-col gap-5">
                    <div>
                        <label className="v-label" htmlFor="settings-username">
                            Username
                        </label>
                        <input
                            id="settings-username"
                            {...register("username")}
                            className="v-input"
                            type="text"
                            placeholder="john-doe"
                        />
                    </div>

                    <div>
                        <label className="v-label" htmlFor="settings-email">
                            Email
                        </label>
                        <input
                            id="settings-email"
                            {...register("email")}
                            className="v-input"
                            type="text"
                            placeholder="john@doe.doe"
                        />
                    </div>

                    <div>
                        <label className="v-label" htmlFor="settings-password">
                            New password
                        </label>
                        <input
                            id="settings-password"
                            {...register("password")}
                            className="v-input"
                            type="password"
                            placeholder="Leave empty to keep your current one"
                            autoComplete="new-password"
                        />
                    </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-hairline pt-6">
                    <button className="v-btn v-btn-primary">Update User</button>
                    <button
                        type="button"
                        onClick={LogoutHandler}
                        className="v-btn v-btn-secondary"
                    >
                        Logout User
                    </button>
                    <button
                        type="button"
                        onClick={DeleteHandler}
                        className="v-btn v-btn-ghost-danger sm:ml-auto"
                    >
                        Delete User
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Settings;
