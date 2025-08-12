import React, { useEffect } from "react";
import { Routes, Route, useLocation, useParams } from "react-router-dom";
// import { useSelector } from "react-redux";
// import { payload } from "../../utils/dataFromLocalstorage";

import LoginPage from "./loginPage/loginPage";
import RegisterPage from "./registerPage";
import { jwtDecode } from "jwt-decode";
import { toast } from "react-toastify";
// import ForgetPassword from "./ForgetPassword";
import { match } from "path-to-regexp";

function Authentication({ children }) {
    const location = useLocation();
    const { uId } = useParams();

    const logOut = () => {
        toast.warning("Your time is Expiration, Login Again!");
        localStorage.removeItem("payload");
        window.location.href = "/login";
    };

    let payload = {
        token: null
    };



    useEffect(() => {
        if (payload.token) {
            const decodeToken = jwtDecode(payload.token);

            const currentTime = Date.now() / 1000;

            const expirationTime = decodeToken.exp;

            if (expirationTime > currentTime) {
                const timeout = (expirationTime - currentTime) * 1000; // konversi ke milidetik
                setTimeout(() => {
                    logOut();
                }, timeout);
            } else {
                // Token sudah kadaluarsa
                logOut();
            }
        }
    }, [payload]);

    const matchPath = (pattern, pathname) => {
        return match(pattern)(pathname) !== false;
    };

    if (
        // !checkLogin &&
        !payload.token &&
        [
            "/login",
            "/register",
            "/registerAdmin",
            "/formForgotPassword",
            "/",
            "/confirmationEmail",
            "/resetPassword/:uId/:token",
            "/contact",
            `/details/:uId`,
        ].some((item) => matchPath(item, location.pathname))
    ) {
        return (
            <div>

                <Routes>
                    <Route path="/" element={<h1>HELLO WORLD</h1>} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    {/* <Route path="/registerAdmin" element={<RegisterAdmin />} /> */}
                        

                </Routes>
            </div>
        );
    } else if (
        !payload &&
        ![
            "/",
        ].includes(location.pathname)
    ) {
        window.location.href = "/login";
        window.localStorage.clear();
        return null;
    }

    return children;
}

export default Authentication;