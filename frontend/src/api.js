const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

function authHeaders() {
    const token = localStorage.getItem("token");
    return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function register(payload) {
    const r = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
    return r.json();
}
export async function login(payload) {
    const r = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
    return r.json();
}

export async function fetchTasks() {
    const r = await fetch(`${API_URL}/tasks`, {
        headers: { ...authHeaders(), "Content-Type": "application/json" },
    });
    return r.json();
}
export async function createTask(title) {
    const r = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: { ...authHeaders(), "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
    });
    return r.json();
}
export async function updateTask(id, body) {
    const r = await fetch(`${API_URL}/tasks/${id}`, {
        method: "PUT",
        headers: { ...authHeaders(), "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
    return r.json();
}
export async function deleteTask(id) {
    const r = await fetch(`${API_URL}/tasks/${id}`, {
        method: "DELETE",
        headers: { ...authHeaders(), "Content-Type": "application/json" },
    });
    return r.json();
}
