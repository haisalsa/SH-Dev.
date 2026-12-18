import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function PublicLayout() {

    const { pathname } = useLocation();

    const isHome = pathname === "/";

    useEffect(() => {

        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant"
        });

    }, [pathname]);

    return (
        <div
            className={`public-layout d-flex flex-column min-vh-100 ${
                isHome ? "public-layout-home" : ""
            }`}
        >

            <Navbar />

            <div
                key={pathname}
                className={`flex-grow-1 public-page-wrapper ${
                    isHome ? "" : "page-enter"
                }`}
            >
                <Outlet />
            </div>

            {!isHome && <Footer />}

        </div>
    );
}

export default PublicLayout;