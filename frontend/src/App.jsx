import { useEffect } from "react";
import Nav from "./components/Nav";
import Mainroutes from "./routes/Mainroutes";
import { useDispatch } from "react-redux";
import { ToastContainer } from "react-toastify";
import { asynccurrentuser } from "./store/actions/userActions";

const App = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(asynccurrentuser());
    }, [dispatch]);

    return (
        <div className="min-h-screen bg-canvas-soft text-ink">
            <Nav />
            <main className="mx-auto w-full max-w-[1400px] px-4 pt-8 pb-24 sm:px-6">
                <Mainroutes />
            </main>
            <ToastContainer position="bottom-right" autoClose={2500} />
        </div>
    );
};

export default App;
