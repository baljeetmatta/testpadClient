import React from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
/* ---------------------- Dashboard (shell) ---------------------- */
 const Dashboard = () => {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
                <div className="text-sm text-gray-500">Overview</div>
            </div>


            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <Card title="Batches" value="12" />
                <Card title="Students" value="1,024" />
                <Card title="Courses" value="8" />
            </section>


            <section className="mt-4">
                <h2 className="text-lg font-medium text-gray-700 mb-3">Recent Activity</h2>
                <div className="divide-y divide-gray-100 rounded-md border border-gray-100 overflow-hidden">
                    <ActivityItem text="New student registered: Jane Doe" />
                    <ActivityItem text="Test " />
                </div>
            </section>
        </div>
    );
};


const Card = ({ title, value }) => (
    <div className="p-4 bg-white border border-gray-100 rounded-lg shadow-sm">
        <div className="text-sm text-gray-500">{title}</div>
        <div className="mt-2 text-2xl font-semibold text-gray-800">{value}</div>
    </div>
);


const ActivityItem = ({ text }) => (
    <div className="px-4 py-3 text-sm text-gray-700">{text}</div>
);

export default Dashboard;