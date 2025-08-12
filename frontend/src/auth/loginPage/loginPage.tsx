import React, { useEffect } from "react";
// import "./animate.css";
import { useFormik, FormikErrors } from "formik";
import { loginSchema } from "./loginSchema";
import { useLogin } from "../../service/authApi";
import { toast } from "react-toastify";

interface LoginFormValues {
    username: string;
    password: string;
}

const LoginPage: React.FC = () => {

    const { mutate, isPending } = useLogin({
        onSuccess: (res: any) => {
            toast.success("Success Login!");
            localStorage.setItem("payload", JSON.stringify(res));
            window.location.href = "/";
        },
        onError: (err: any) => {
            console.error("ERR:", err);
            const message = err?.response?.data?.msg || "Login Failed!";
            toast.error(message);
        },
    });

    const { handleBlur, handleChange, errors, values, touched, handleSubmit } = useFormik<LoginFormValues>({
        initialValues: {
            username: "",
            password: "",
        },
        // validationSchema: loginSchema,
        onSubmit: (values: any) => {
            console.log("VALUE: ", values)
            // mutate(values);
        },
    });

    if (isPending) {
        return <div>Loading...</div>;
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded shadow-md w-full max-w-md"
            >
                <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

                <label htmlFor="username" className="block mb-2 font-medium">
                    Username
                </label>
                <input
                    type="text"
                    id="username"
                    name="username"
                    value={values.username}
                    onChange={handleChange}
                    placeholder="Enter your username"
                    className="w-full p-3 border border-gray-300 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                />

                <label htmlFor="password" className="block mb-2 font-medium">
                    Password
                </label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    value={values.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full p-3 border border-gray-300 rounded mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                />

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700 transition"
                >
                    Login
                </button>
            </form>
        </div>
    );
};

export default LoginPage;
