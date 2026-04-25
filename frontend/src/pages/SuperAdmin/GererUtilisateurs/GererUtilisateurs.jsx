import React, { useState, useEffect, useCallback } from "react";
import {
    Search,
    UserPlus,
    Edit2,
    ToggleLeft,
    ToggleRight,
    X,
    Copy,
    Check,
    Users,
    UserCheck,
    UserX,
    Shield,
} from "lucide-react";
import {
    fetchAllUsers,
    createUser,
    updateUser,
    toggleUserStatus,
} from "../../../api/userManagement";
import "./GererUtilisateurs.css";

// ──────────────────────────────────────────────────────────
// Initiales avatar
// ──────────────────────────────────────────────────────────
const getInitials = (name = "") =>
    name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

// ──────────────────────────────────────────────────────────
// Composant principal
// ──────────────────────────────────────────────────────────
export default function GererUtilisateurs() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [globalError, setGlobalError] = useState("");

    // Filtres
    const [search, setSearch] = useState("");
    const [filterRole, setFilterRole] = useState("all");
    const [filterStatus, setFilterStatus] = useState("all");

    // Modals
    const [showCreate, setShowCreate] = useState(false);
    const [showEdit, setShowEdit] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    // Données des modals
    const [selectedUser, setSelectedUser] = useState(null);
    const [tempPassword, setTempPassword] = useState("");
    const [copied, setCopied] = useState(false);

    // Form création
    const [createForm, setCreateForm] = useState({ name: "", email: "", role: "joueur" });
    const [createError, setCreateError] = useState("");
    const [createLoading, setCreateLoading] = useState(false);
    const [createSuccess, setCreateSuccess] = useState(false);

    // Form édition
    const [editForm, setEditForm] = useState({ name: "", email: "", role: "" });
    const [editError, setEditError] = useState("");
    const [editLoading, setEditLoading] = useState(false);

    // Confirm toggle
    const [toggleLoading, setToggleLoading] = useState(false);

    // ── Chargement des utilisateurs ──
    const loadUsers = useCallback(async () => {
        setLoading(true);
        setGlobalError("");
        try {
            const data = await fetchAllUsers();
            setUsers(data);
        } catch (err) {
            setGlobalError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadUsers();
    }, [loadUsers]);

    // ── Filtrage ──
    const filteredUsers = users.filter((u) => {
        const matchSearch =
            u.name.toLowerCase().includes(search.toLowerCase()) ||
            u.email.toLowerCase().includes(search.toLowerCase());
        const matchRole = filterRole === "all" || u.role === filterRole;
        const matchStatus =
            filterStatus === "all" ||
            (filterStatus === "actif" && u.actif) ||
            (filterStatus === "inactif" && !u.actif);
        return matchSearch && matchRole && matchStatus;
    });

    // ── Stats ──
    const stats = {
        total: users.length,
        actifs: users.filter((u) => u.actif).length,
        inactifs: users.filter((u) => !u.actif).length,
        admins: users.filter((u) => u.role === "admin").length,
    };

    // ────────────────────────────────────────────────
    // Création
    // ────────────────────────────────────────────────
    const openCreate = () => {
        setCreateForm({ name: "", email: "", role: "joueur" });
        setCreateError("");
        setCreateSuccess(false);
        setTempPassword("");
        setShowCreate(true);
    };

    const handleCreate = async () => {
        if (!createForm.name.trim() || !createForm.email.trim()) {
            setCreateError("Tous les champs sont obligatoires.");
            return;
        }
        setCreateLoading(true);
        setCreateError("");
        try {
            const res = await createUser(createForm);
            setTempPassword(res.tempPassword);
            setCreateSuccess(true);
            await loadUsers();
        } catch (err) {
            setCreateError(err.message);
        } finally {
            setCreateLoading(false);
        }
    };

    const closeCreate = () => {
        setShowCreate(false);
        setCreateSuccess(false);
        setTempPassword("");
        setCopied(false);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(tempPassword);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    // ────────────────────────────────────────────────
    // Édition
    // ────────────────────────────────────────────────
    const openEdit = (user) => {
        setSelectedUser(user);
        setEditForm({ name: user.name, email: user.email, role: user.role });
        setEditError("");
        setShowEdit(true);
    };

    const handleEdit = async () => {
        if (!editForm.name.trim() || !editForm.email.trim()) {
            setEditError("Tous les champs sont obligatoires.");
            return;
        }
        setEditLoading(true);
        setEditError("");
        try {
            await updateUser(selectedUser._id || selectedUser.id, editForm);
            await loadUsers();
            setShowEdit(false);
        } catch (err) {
            setEditError(err.message);
        } finally {
            setEditLoading(false);
        }
    };

    // ────────────────────────────────────────────────
    // Toggle statut
    // ────────────────────────────────────────────────
    const openConfirm = (user) => {
        setSelectedUser(user);
        setShowConfirm(true);
    };

    const handleToggle = async () => {
        setToggleLoading(true);
        try {
            await toggleUserStatus(selectedUser._id || selectedUser.id);
            await loadUsers();
            setShowConfirm(false);
        } catch (err) {
            setGlobalError(err.message);
        } finally {
            setToggleLoading(false);
        }
    };

    // ────────────────────────────────────────────────
    // Render
    // ────────────────────────────────────────────────
    return (
        <div className="gu-page">
            {/* ── Header ── */}
            <div className="gu-header">
                <div>
                    <h1 className="gu-title">Gérer les utilisateurs</h1>
                    <p className="gu-subtitle">Gérez les comptes Admin et Joueur de votre plateforme</p>
                </div>
                <button className="gu-btn-primary" onClick={openCreate}>
                    <UserPlus size={16} />
                    Nouveau compte
                </button>
            </div>

            {/* ── Stats ── */}
            <div className="gu-stats">
                <div className="gu-stat-card">
                    <div className="gu-stat-icon blue"><Users size={20} color="#2563eb" /></div>
                    <div>
                        <div className="gu-stat-label">Total</div>
                        <div className="gu-stat-value">{stats.total}</div>
                    </div>
                </div>
                <div className="gu-stat-card">
                    <div className="gu-stat-icon green"><UserCheck size={20} color="#059669" /></div>
                    <div>
                        <div className="gu-stat-label">Actifs</div>
                        <div className="gu-stat-value">{stats.actifs}</div>
                    </div>
                </div>
                <div className="gu-stat-card">
                    <div className="gu-stat-icon red"><UserX size={20} color="#dc2626" /></div>
                    <div>
                        <div className="gu-stat-label">Inactifs</div>
                        <div className="gu-stat-value">{stats.inactifs}</div>
                    </div>
                </div>
                <div className="gu-stat-card">
                    <div className="gu-stat-icon yellow"><Shield size={20} color="#d97706" /></div>
                    <div>
                        <div className="gu-stat-label">Admins</div>
                        <div className="gu-stat-value">{stats.admins}</div>
                    </div>
                </div>
            </div>

            {/* ── Toolbar ── */}
            <div className="gu-toolbar">
                <div className="gu-search-wrap">
                    <Search size={15} color="#9ca3af" />
                    <input
                        type="text"
                        placeholder="Rechercher par nom ou email..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        id="gu-search"
                    />
                </div>
                <select
                    className="gu-filter-select"
                    value={filterRole}
                    onChange={(e) => setFilterRole(e.target.value)}
                    id="gu-filter-role"
                >
                    <option value="all">Tous les rôles</option>
                    <option value="admin">Admin</option>
                    <option value="joueur">Joueur</option>
                </select>
                <select
                    className="gu-filter-select"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    id="gu-filter-status"
                >
                    <option value="all">Tous les statuts</option>
                    <option value="actif">Actifs</option>
                    <option value="inactif">Inactifs</option>
                </select>
            </div>

            {/* ── Erreur globale ── */}
            {globalError && (
                <div className="gu-error" style={{ marginBottom: 16 }}>
                    ⚠️ {globalError}
                </div>
            )}

            {/* ── Table ── */}
            <div className="gu-table-wrap">
                {loading ? (
                    <div className="gu-empty">
                        <div className="gu-empty-icon">⏳</div>
                        <p>Chargement des utilisateurs...</p>
                    </div>
                ) : filteredUsers.length === 0 ? (
                    <div className="gu-empty">
                        <div className="gu-empty-icon">👤</div>
                        <p>Aucun utilisateur trouvé.</p>
                    </div>
                ) : (
                    <table className="gu-table">
                        <thead>
                            <tr>
                                <th>Utilisateur</th>
                                <th>Rôle</th>
                                <th>Créé le</th>
                                <th>Statut</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.map((user) => (
                                <tr key={user._id || user.id}>
                                    {/* Utilisateur */}
                                    <td>
                                        <div className="gu-user-cell">
                                            <div className={`gu-avatar ${user.role}`}>
                                                {getInitials(user.name)}
                                            </div>
                                            <div>
                                                <div className="gu-user-name">{user.name}</div>
                                                <div className="gu-user-email">{user.email}</div>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Rôle */}
                                    <td>
                                        <span className={`gu-badge ${user.role}`}>
                                            {user.role === "admin" ? "Admin" : "Joueur"}
                                        </span>
                                    </td>

                                    {/* Date */}
                                    <td style={{ color: "#6b7280", fontSize: "0.82rem" }}>
                                        {new Date(user.createdAt).toLocaleDateString("fr-FR", {
                                            day: "2-digit",
                                            month: "short",
                                            year: "numeric",
                                        })}
                                    </td>

                                    {/* Statut */}
                                    <td>
                                        <span className={`gu-badge ${user.actif ? "actif" : "inactif"}`}>
                                            <span className="gu-badge-dot" />
                                            {user.actif ? "Actif" : "Inactif"}
                                        </span>
                                    </td>

                                    {/* Actions */}
                                    <td>
                                        <div className="gu-actions">
                                            {/* Éditer */}
                                            <button
                                                className="gu-btn-icon edit"
                                                title="Modifier"
                                                onClick={() => openEdit(user)}
                                                id={`gu-edit-${user._id || user.id}`}
                                            >
                                                <Edit2 size={15} />
                                            </button>

                                            {/* Toggle statut */}
                                            <button
                                                className={`gu-btn-icon ${user.actif ? "toggle-on" : "toggle-off"}`}
                                                title={user.actif ? "Désactiver le compte" : "Activer le compte"}
                                                onClick={() => openConfirm(user)}
                                                id={`gu-toggle-${user._id || user.id}`}
                                            >
                                                {user.actif ? <ToggleRight size={16} /> : <ToggleLeft size={16} />}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* ════════════════════════════════════════════
                MODAL — Créer un compte
            ════════════════════════════════════════════ */}
            {showCreate && (
                <div className="gu-overlay" onClick={(e) => e.target === e.currentTarget && !createSuccess && closeCreate()}>
                    <div className="gu-modal">
                        {/* Header */}
                        <div className="gu-modal-header">
                            <div className="gu-modal-title">
                                <div className="gu-modal-icon">👤</div>
                                {createSuccess ? "Compte créé !" : "Créer un compte"}
                            </div>
                            <button className="gu-modal-close" onClick={closeCreate}><X size={16} /></button>
                        </div>

                        {/* Body */}
                        <div className="gu-modal-body">
                            {!createSuccess ? (
                                <>
                                    {createError && (
                                        <div className="gu-error">⚠️ {createError}</div>
                                    )}
                                    <div className="gu-field">
                                        <label className="gu-label">Nom complet</label>
                                        <input
                                            id="gu-create-name"
                                            className="gu-input"
                                            type="text"
                                            placeholder="Ex: Ahmed Ben Ali"
                                            value={createForm.name}
                                            onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="gu-field">
                                        <label className="gu-label">Adresse email</label>
                                        <input
                                            id="gu-create-email"
                                            className="gu-input"
                                            type="email"
                                            placeholder="email@exemple.com"
                                            value={createForm.email}
                                            onChange={(e) => setCreateForm({ ...createForm, email: e.target.value })}
                                        />
                                    </div>
                                    <div className="gu-field">
                                        <label className="gu-label">Rôle</label>
                                        <select
                                            id="gu-create-role"
                                            className="gu-select"
                                            value={createForm.role}
                                            onChange={(e) => setCreateForm({ ...createForm, role: e.target.value })}
                                        >
                                            <option value="joueur">Joueur</option>
                                            <option value="admin">Admin</option>
                                        </select>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="gu-success-msg">
                                        ✅ Compte créé avec succès ! Communiquez le mot de passe ci-dessous à l'utilisateur.
                                    </div>
                                    <div className="gu-temp-pass">
                                        <div className="gu-temp-pass-label">
                                            🔑 Mot de passe temporaire (visible une seule fois)
                                        </div>
                                        <div className="gu-temp-pass-value">{tempPassword}</div>
                                        <div className="gu-temp-pass-hint">
                                            L'utilisateur devra changer ce mot de passe lors de sa première connexion.
                                        </div>
                                        <button className="gu-copy-btn" onClick={handleCopy}>
                                            {copied ? <><Check size={13} /> Copié !</> : <><Copy size={13} /> Copier</>}
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="gu-modal-footer">
                            {!createSuccess ? (
                                <>
                                    <button className="gu-btn-cancel" onClick={closeCreate}>Annuler</button>
                                    <button
                                        className="gu-btn-submit"
                                        onClick={handleCreate}
                                        disabled={createLoading}
                                        id="gu-create-submit"
                                    >
                                        {createLoading ? "Création..." : "Créer le compte"}
                                    </button>
                                </>
                            ) : (
                                <button className="gu-btn-submit" onClick={closeCreate}>
                                    Fermer
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* ════════════════════════════════════════════
                MODAL — Éditer un compte
            ════════════════════════════════════════════ */}
            {showEdit && selectedUser && (
                <div className="gu-overlay" onClick={(e) => e.target === e.currentTarget && setShowEdit(false)}>
                    <div className="gu-modal">
                        <div className="gu-modal-header">
                            <div className="gu-modal-title">
                                <div className="gu-modal-icon">✏️</div>
                                Modifier le compte
                            </div>
                            <button className="gu-modal-close" onClick={() => setShowEdit(false)}><X size={16} /></button>
                        </div>

                        <div className="gu-modal-body">
                            {editError && <div className="gu-error">⚠️ {editError}</div>}

                            <div className="gu-field">
                                <label className="gu-label">Nom complet</label>
                                <input
                                    id="gu-edit-name"
                                    className="gu-input"
                                    type="text"
                                    value={editForm.name}
                                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                />
                            </div>
                            <div className="gu-field">
                                <label className="gu-label">Adresse email</label>
                                <input
                                    id="gu-edit-email"
                                    className="gu-input"
                                    type="email"
                                    value={editForm.email}
                                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                                />
                            </div>
                            <div className="gu-field">
                                <label className="gu-label">Rôle</label>
                                <select
                                    id="gu-edit-role"
                                    className="gu-select"
                                    value={editForm.role}
                                    onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
                                >
                                    <option value="joueur">Joueur</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                        </div>

                        <div className="gu-modal-footer">
                            <button className="gu-btn-cancel" onClick={() => setShowEdit(false)}>Annuler</button>
                            <button
                                className="gu-btn-submit"
                                onClick={handleEdit}
                                disabled={editLoading}
                                id="gu-edit-submit"
                            >
                                {editLoading ? "Enregistrement..." : "Enregistrer"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ════════════════════════════════════════════
                MODAL — Confirmer activation / désactivation
            ════════════════════════════════════════════ */}
            {showConfirm && selectedUser && (
                <div className="gu-overlay" onClick={(e) => e.target === e.currentTarget && setShowConfirm(false)}>
                    <div className="gu-modal">
                        <div className="gu-modal-header">
                            <div className="gu-modal-title">
                                <div className="gu-modal-icon">
                                    {selectedUser.actif ? "🔴" : "🟢"}
                                </div>
                                Confirmer l'action
                            </div>
                            <button className="gu-modal-close" onClick={() => setShowConfirm(false)}><X size={16} /></button>
                        </div>

                        <div className="gu-confirm-content">
                            <div className="gu-confirm-icon">
                                {selectedUser.actif ? "⚠️" : "✅"}
                            </div>
                            <p className="gu-confirm-text">
                                Voulez-vous {selectedUser.actif ? "désactiver" : "activer"} le compte de
                            </p>
                            <p className="gu-confirm-name">{selectedUser.name} ?</p>
                            <p style={{ fontSize: "0.8rem", color: "#6b7280", marginTop: 8 }}>
                                {selectedUser.actif
                                    ? "L'utilisateur ne pourra plus se connecter."
                                    : "L'utilisateur pourra à nouveau se connecter."}
                            </p>
                        </div>

                        <div className="gu-modal-footer">
                            <button className="gu-btn-cancel" onClick={() => setShowConfirm(false)}>Annuler</button>
                            <button
                                className="gu-btn-submit"
                                style={{
                                    background: selectedUser.actif
                                        ? "linear-gradient(135deg,#ef4444,#dc2626)"
                                        : "linear-gradient(135deg,#10b981,#059669)",
                                    boxShadow: selectedUser.actif
                                        ? "0 4px 10px rgba(239,68,68,0.3)"
                                        : "0 4px 10px rgba(16,185,129,0.3)",
                                }}
                                onClick={handleToggle}
                                disabled={toggleLoading}
                                id="gu-toggle-confirm"
                            >
                                {toggleLoading
                                    ? "En cours..."
                                    : selectedUser.actif
                                        ? "Désactiver"
                                        : "Activer"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
