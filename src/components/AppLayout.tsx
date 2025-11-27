import React from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import Topbar from "./Topbar";
import Sidebar from "./Sidebar";

/* ---------------------- App Layout ---------------------- */
export const AppLayout = ({ children, onLogout }) => {
    return (
        <div className="min-h-screen bg-gray-50">
            <Topbar onLogout={onLogout} />
            <div className="max-w-6xl mx-auto px-4 py-6 flex gap-6">
                <Sidebar />


                <main className="flex-1 bg-white rounded-lg shadow-sm p-6">
                    {children ?? <Outlet />}
                </main>
            </div>
        </div>
    );
};