// client/src/pages/Auth/Register.jsx
import React, { useState } from "react";
import { register } from "../api";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        const res = await register({ name, email, password });
        if (res.token) {
            localStorage.setItem("token", res.token);
            localStorage.setItem("user", JSON.stringify(res.user));
            navigate("/");
        } else {
            setError(res.message || "Registration failed");
        }
    };

    return (
        <div style={styles.container}>
            <h2>Register</h2>
            <form onSubmit={handleRegister} style={styles.form}>
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    style={styles.input}
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={styles.input}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={styles.input}
                />
                <button type="submit" style={styles.button}>
                    Register
                </button>
                {error && <p style={styles.error}>{error}</p>}
            </form>
            <p>
                Already have an account?{" "}
                <Link to="/auth" style={styles.link}>
                    Login
                </Link>
            </p>
        </div>
    );
}

const styles = {
    container: { maxWidth: 400, margin: "60px auto", textAlign: "center" },
    form: { display: "flex", flexDirection: "column", gap: 12 },
    input: { padding: "10px", fontSize: "16px" },
    button: { padding: "10px", fontSize: "16px", cursor: "pointer" },
    error: { color: "red" },
    link: { color: "#007bff", textDecoration: "none" },
};
