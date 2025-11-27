import React from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";



/* ---------------------- Sidebar ---------------------- */
 const Sidebar = () => {
    const items = [
        ["/dashboard/batches", "Batches"],
        ["/dashboard/students", "Students"],
        ["/dashboard/courses", "Courses"],
        ["/dashboard/questions", "Questions"],
        ["/dashboard/tests", "Tests"]
    ];


    return (
        <aside className="hidden md:block w-56 border-r border-gray-100 bg-white">
            <nav className="p-6 space-y-2">
                {items.map(([to, label]) => (
                    <NavLink
                        key={to}
                        to={to.replace("/dashboard/", "")}
                        className={({ isActive }) =>
                            `block px-3 py-2 rounded-md text-sm font-medium ${isActive ? "bg-gray-900 text-white" : "text-gray-700 hover:bg-gray-50"
                            }`
                        }
                    >
                        {label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
};
export default Sidebar;