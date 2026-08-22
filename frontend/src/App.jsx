import { useEffect } from "react";
import Nav from "./components/Nav";
import Mainroutes from "./routes/Mainroutes";
import { useDispatch, useSelector } from "react-redux";
import { asynccurrentuser } from "./store/actions/userActions";

const App = () => {
    const { user } = useSelector((state) => state.userReducer);
    const dispatch = useDispatch();

    useEffect(() => {
        !user && dispatch(asynccurrentuser());
    }, [user]);

    return (
        <div className="min-h-screen bg-canvas-soft text-ink">
            <Nav />
            <main className="mx-auto w-full max-w-[1400px] px-4 pt-8 pb-24 sm:px-6">
                <Mainroutes />
            </main>
        </div>
    );
};

export default App;
