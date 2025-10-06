import React, { useEffect, useState } from "react";
import { fetchTasks, createTask, updateTask, deleteTask } from "../api";

export default function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const [text, setText] = useState("");
    const [filter, setFilter] = useState("all");
    const user = JSON.parse(localStorage.getItem("user") || "null");

    const load = async () => {
        const data = await fetchTasks();
        setTasks(Array.isArray(data) ? data : []);
    };

    useEffect(() => {
        load();
    }, []);

    const add = async () => {
        if (!text.trim()) return;
        await createTask(text.trim());
        setText("");
        load();
    };

    const toggle = async (t) => {
        await updateTask(t._id, {
            status: t.status === "pending" ? "completed" : "pending",
        });
        load();
    };

    const remove = async (id) => {
        await deleteTask(id);
        load();
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/auth/login";
    };

    const filtered = tasks.filter((t) => (filter === "all" ? true : t.status === filter));

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <h2>Tasks {user ? `— ${user.name}` : ""}</h2>
                <button
                    onClick={logout}
                    style={{ ...styles.button, background: "#e74c3c" }}
                >
                    Logout
                </button>
            </header>

            <div style={styles.addTask}>
                <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Add new task..."
                    style={styles.input}
                />
                <button onClick={add} style={{ ...styles.button, background: "#2ecc71" }}>
                    Add
                </button>
            </div>

            <div style={styles.filter}>
                <label style={{ marginRight: 8 }}>Filter:</label>
                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    style={styles.select}
                >
                    <option value="all">All</option>
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                </select>
            </div>

            <ul style={styles.taskList}>
                {filtered.map((t) => (
                    <li key={t._id} style={styles.taskItem}>
                        <div>
                            <strong
                                style={{
                                    ...styles.taskTitle,
                                    textDecoration:
                                        t.status === "completed"
                                            ? "line-through"
                                            : "none",
                                    color:
                                        t.status === "completed" ? "#95a5a6" : "#2c3e50",
                                }}
                            >
                                {t.title}
                            </strong>
                            <div style={styles.taskDate}>
                                {new Date(t.createdAt).toLocaleString()}
                            </div>
                        </div>
                        <div>
                            <button
                                onClick={() => toggle(t)}
                                style={{ ...styles.button, background: "#3498db" }}
                            >
                                {t.status === "pending" ? "Complete" : "Undo"}
                            </button>
                            <button
                                onClick={() => remove(t._id)}
                                style={{
                                    ...styles.button,
                                    background: "#e67e22",
                                    marginLeft: 6,
                                }}
                            >
                                Delete
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

const styles = {
    container: {
        maxWidth: 700,
        margin: "40px auto",
        padding: 20,
        fontFamily: "Arial, sans-serif",
    },
    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20,
    },
    addTask: { display: "flex", marginBottom: 15 },
    input: {
        flex: 1,
        padding: 10,
        fontSize: 16,
        borderRadius: 4,
        border: "1px solid #ccc",
        marginRight: 10,
    },
    button: {
        padding: "8px 16px",
        color: "#fff",
        border: "none",
        borderRadius: 4,
        cursor: "pointer",
        fontSize: 14,
    },
    filter: { marginBottom: 20 },
    select: { padding: 8, fontSize: 14, borderRadius: 4, border: "1px solid #ccc" },
    taskList: { listStyle: "none", padding: 0 },
    taskItem: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 12,
        borderBottom: "1px solid #eee",
        borderRadius: 4,
        marginBottom: 8,
        background: "#f9f9f9",
    },
    taskTitle: { fontSize: 16 },
    taskDate: { fontSize: 12, color: "#7f8c8d" },
};
