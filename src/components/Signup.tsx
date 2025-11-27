import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;

import { NavLink, useNavigate } from "react-router-dom";
export const Signup = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();


    const onSubmit = async (data) => {
        try {
            console.log("Submitting data:", data);
            console.log(`${API_URL}/api/auth/register`);
            
            const res = await fetch(`${API_URL}/api/auth/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });


            const json = await res.json();


            if (!res.ok) throw new Error(json.message || "Signup failed");


            // show success and redirect to login
            navigate("/login");
        } catch (err) {
            alert(err.message);
        }
    };


    return (
        <div className="max-w-md mx-auto py-12">
            <div className="bg-white p-8 rounded-lg shadow">
                <h2 className="text-2xl font-semibold mb-2">Create account</h2>
                <p className="text-sm text-gray-500 mb-6">Enter your details to create your account</p>


                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-sm text-gray-700 mb-1">Full name</label>
                        <input
                            {...register("name", { required: "Name is required" })}
                            className="w-full p-2 border rounded-md"
                        />
                        {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
                    </div>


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
                            {...register("password", { required: "Password is required", minLength: { value: 6, message: "Minimum 6 characters" } })}
                            className="w-full p-2 border rounded-md"
                        />
                        {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password.message}</p>}
                    </div>


                    <button className="w-full py-2 rounded-md bg-green-600 text-white">Create account</button>


                    <div className="text-center text-sm text-gray-500">
                        Already have an account? <NavLink to="/login" className="text-blue-600">Sign in</NavLink>
                    </div>
                </form>
            </div>
        </div>
    );
};
export default Signup;
