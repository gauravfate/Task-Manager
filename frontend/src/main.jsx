import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";

function Protected({ children }) {
    const token = localStorage.getItem("token");
    if (!token) return <Navigate to="/auth" replace />;
    return children;
}

createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        <Routes>
            <Route path="/auth" element={<Auth />} />
            <Route path="/register" element={<Register />} />
            <Route
                path="/"
                element={
                    <Protected>
                        <Dashboard />
                    </Protected>
                }
            />
        </Routes>
    </BrowserRouter>
);
