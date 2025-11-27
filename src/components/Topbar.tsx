import React from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";


/*
Minimal & Clean UI
- Tailwind CSS utility classes assumed
- Contains: AppLayout, Topbar, Sidebar, Dashboard, Login, Signup
- Designed to be lightweight and mobile-first
*/


/* ---------------------- Topbar ---------------------- */
 const Topbar = ({ onLogout }) => {
    return (
        <header className="w-full border-b border-gray-200 bg-white/60 backdrop-blur-sm">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="text-xl font-semibold">TestPad</div>
                    <div className="text-sm text-gray-500">Minimal Dashboard</div>
                </div>


                <div className="flex items-center gap-3">
                    <button
                        onClick={onLogout}
                        className="text-sm px-3 py-1 rounded-md border border-gray-200 hover:bg-gray-50"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </header>
    );
};
export default Topbar;