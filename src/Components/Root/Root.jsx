import { Outlet, useNavigation } from "react-router-dom";
import Footer from "../Footer/Footer";
import NavBar from "../NavBar/NavBar";

const Root = () => {
    const navigation = useNavigation();

    return (
        <div className="min-h-screen">
            <NavBar></NavBar>
            <main className="max-w-7xl mx-auto">
            {
                navigation.state === "loading" ?
                <div className="text-center mt-96">
                    <span className="loading loading-spinner loading-lg"></span>
                </div>
                :
                <Outlet></Outlet>
            }
            </main>
            <Footer></Footer>
        </div>
    );
};

export default Root;