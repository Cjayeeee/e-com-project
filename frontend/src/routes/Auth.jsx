import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

// For signed-in users only. Add adminOnly for admin pages.
// This only hides pages. The real check is done by the API.
const Auth = ({ children, adminOnly = false }) => {
    const { user, sessionChecked } = useSelector((state) => state.userReducer);
    if (!sessionChecked) return null;
    if (!user) return <Navigate to="/signin" />;
    if (adminOnly && !user.isAdmin) return <Navigate to="/" />;
    return children;
};

export default Auth;
