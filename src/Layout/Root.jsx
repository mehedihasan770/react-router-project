import { Outlet } from "react-router";
import Footer from "../Components/Footer/Footer";
import Navber from "../Components/Navber/Navber";

const Root = () => {
    return (
        <>
            <div>
                <Navber></Navber>
                <main className="w-[1650px] mx-auto min-h-[calc(100vh-243px)] mt-20">
                    <Outlet></Outlet>
                </main>
                <Footer></Footer>
            </div>
        </>
    );
};

export default Root;