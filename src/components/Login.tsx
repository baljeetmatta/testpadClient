import React from "react";
import { useForm } from "react-hook-form";
const API_URL = import.meta.env.VITE_API_URL;

import { NavLink, useNavigate } from "react-router-dom";
/* ---------------------- Auth Pages ---------------------- */
export const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();


    const onSubmit = async (data) => {
        try {
            const res = await fetch(`${API_URL}/api/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });


            const json = await res.json();
console.log(json);


            if (!res.ok) throw new Error(json.message || "Login failed");


            // store token (simple approach)
            localStorage.setItem("token", json.token);


            // redirect to dashboard
            navigate("/dashboard");
        } catch (err) {
            //alert(err.message);
            console.log(err.message);
        }
    };


    return (
        <div className="max-w-md mx-auto py-12">
            <div className="bg-white p-8 rounded-lg shadow">
                <h2 className="text-2xl font-semibold mb-2">Welcome back</h2>
                <p className="text-sm text-gray-500 mb-6">Sign in to your account</p>


                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-sm text-gray-700 mb-1">Email</label>
                        <input
                            type="email"
                            {...register("email", { required: "Email is required" })}
                            className="w-full p-2 border rounded-md"
                        />
                        {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
                    </div>


                    <div>
                        <label className="block text-sm text-gray-700 mb-1">Password</label>
                        <input
                            type="password"
                            {...register("password", { required: "Password is required" })}
                            className="w-full p-2 border rounded-md"
                        />
                        {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password.message}</p>}
                    </div>


                    <button className="w-full py-2 rounded-md bg-gray-900 text-white">Sign in</button>


                    <div className="text-center text-sm text-gray-500">
                        Don’t have an account? <NavLink to="/signup" className="text-blue-600">Sign up</NavLink>
                    </div>
                </form>
            </div>
        </div>
)};
export default Login;
