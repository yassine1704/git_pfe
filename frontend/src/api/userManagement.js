const API_URL = import.meta.env.VITE_API_URL;

const getAuthHeaders = () => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    return {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
    };
};

// Lister tous les utilisateurs
export const fetchAllUsers = async () => {
    const res = await fetch(`${API_URL}/api/users`, {
        headers: getAuthHeaders(),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Erreur lors du chargement");
    return data.users;
};

// Créer un utilisateur
export const createUser = async ({ name, email, role }) => {
    const res = await fetch(`${API_URL}/api/users`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ name, email, role }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Erreur lors de la création");
    return data;
};

// Modifier un utilisateur
export const updateUser = async (id, { name, email, role }) => {
    const res = await fetch(`${API_URL}/api/users/${id}`, {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify({ name, email, role }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Erreur lors de la modification");
    return data;
};

// Activer / Désactiver un utilisateur
export const toggleUserStatus = async (id) => {
    const res = await fetch(`${API_URL}/api/users/${id}/status`, {
        method: "PATCH",
        headers: getAuthHeaders(),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Erreur lors du changement de statut");
    return data;
};
