import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Header() {
    return (
        <div className="flex items-center justify-between p-4 bg-gray-200">
            <Link to="/">Welcome to new project</Link>
            <ul className="flex space-x-4">
                <li>
                    <NavLink
                        to="/employees"
                        className={({ isActive }) =>
                            `px-3 py-2 rounded-md text-sm font-medium ${isActive
                                ? "bg-blue-400 text-white"
                                : "bg-blue-600 text-white hover:bg-blue-800 hover:text-white"
                            }`
                        }
                    >
                        Employees
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/login"
                        className={({ isActive }) =>
                            `px-3 py-2 rounded-md text-sm font-medium ${isActive
                                ? "bg-blue-400 text-white"
                                : "bg-blue-600 text-white hover:bg-blue-800 hover:text-white"
                            }`
                        }
                    >
                        Login
                    </NavLink>
                </li>
            </ul>
        </div>
    );
}