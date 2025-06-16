import { Outlet } from "react-router-dom";

export default function AuthLayout() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-xl">
                <div className="flex items-center justify-center mb-4">
                    <h1 className="text-3xl font-poppins font-extrabold text-gray-800">
                        <span className="text-black">KlikApotek</span>
                    </h1>
                </div>

                <Outlet/>

                <p className="text-center text-sm text-gray-500 mt-4">
                    © 2025 Sedap Restaurant Admin Dashboard. All rights reserved.
                </p>
            </div>
        </div>
    );
}
