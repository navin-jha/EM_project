import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";

function Login() {
    const [login, setLogin] = useState({
        name: "",
        email: "",
        password: "",
    });

    const LoginEmp = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("/api/login", login);
            setLogin({ name: "", email: "", password: "" });
            toast.success("Login successful!");  
        } catch (error) {
            toast.error("Error logging in!");    
        }
    };

    return (
        <>
            <Toaster position="top-right" />

            <form
                onSubmit={LoginEmp}
                className="bg-gray-400 p-4 rounded-md w-1/3 mx-auto mt-10"
            >
                <input
                    type="text"
                    name="name"
                    placeholder="Enter name"
                    value={login.name}
                    className="bg-transparent border-b-2 w-full mb-4 outline-none text-black placeholder:text-gray-700"
                    onChange={(e) => setLogin({ ...login, name: e.target.value })}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={login.email}
                    className="bg-transparent border-b-2 w-full mb-4 outline-none text-black placeholder:text-gray-700"
                    onChange={(e) => setLogin({ ...login, email: e.target.value })}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    value={login.password}
                    className="bg-transparent border-b-2 w-full mb-4 outline-none text-black placeholder:text-gray-700"
                    onChange={(e) => setLogin({ ...login, password: e.target.value })}
                    required
                />

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded mt-4 w-full"
                >
                    Login
                </button>
            </form>
        </>
    );
}

export default Login;
