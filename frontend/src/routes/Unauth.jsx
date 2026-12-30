import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const Unauth = (props) => {
    const { user, sessionChecked } = useSelector((state) => state.userReducer);
    if (!sessionChecked) return null;
    return !user ? props.children : <Navigate to="/" />;
};

export default Unauth;
