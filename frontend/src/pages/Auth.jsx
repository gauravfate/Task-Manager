import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api";

export default function Login() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: "", password: "" });
    const [err, setErr] = useState("");

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErr("");
        const res = await login(form);
        if (res.token) {
            localStorage.setItem("token", res.token);
            localStorage.setItem("user", JSON.stringify(res.user));
            navigate("/"); // redirect to dashboard
        } else {
            setErr(res.message || "Login failed");
        }
    };

    return (
        <div style={{ maxWidth: 400, margin: "40px auto", textAlign: "center" }}>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    style={{
                        display: "block",
                        width: "100%",
                        marginBottom: 10,
                        padding: 8,
                    }}
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    style={{
                        display: "block",
                        width: "100%",
                        marginBottom: 10,
                        padding: 8,
                    }}
                />
                <button type="submit" style={{ width: "100%", padding: 8 }}>
                    Login
                </button>
            </form>
            {err && <p style={{ color: "red" }}>{err}</p>}
            <p>
                Don’t have an account?{" "}
                <button
                    onClick={() => navigate("/register")}
                    style={{
                        background: "none",
                        border: "none",
                        color: "blue",
                        textDecoration: "underline",
                        cursor: "pointer",
                    }}
                >
                    Register
                </button>
            </p>
        </div>
    );
}
