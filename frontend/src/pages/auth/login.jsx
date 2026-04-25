import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import illustration from "../../assets/images/auth.png";
import logo from "../../assets/images/logo.png";

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const API_URL = import.meta.env.VITE_API_URL;


    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const res = await fetch(`${API_URL}/api/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.message || "Login failed");
            } else {
                console.log("Login successful:", data);

                // Save token and user info
                const { token, user } = data;
                if (rememberMe) {
                    localStorage.setItem("token", token);
                    localStorage.setItem("user", JSON.stringify(user));
                } else {
                    sessionStorage.setItem("token", token);
                    sessionStorage.setItem("user", JSON.stringify(user));
                }

                // ✅ Première connexion → forcer le changement de mot de passe
                if (user.premiereConnexion) {
                    navigate("/profile", { state: { premiereConnexion: true } });
                    return;
                }

                // ✅ Redirect based on role
                if (user.role === "admin" || user.role === "super admin") {
                    navigate("/Dashboard-super-admin");
                } else {
                    navigate("/Dashboards");
                }
            }
        } catch (err) {
            console.error("Login error:", err);
            setError("Erreur serveur");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex w-full min-h-screen bg-white dark:bg-[#1A1D23] transition-colors duration-300">

            {/* LEFT SIDE */}
            <div className="hidden lg:flex lg:w-2/5 relative overflow-hidden bg-gradient-to-b from-[#9FC9E4] to-white rounded-xl">
                <div className="absolute top-6 left-8 z-20">
                    <img src={logo} alt="Business Land Logo" className="w-12 h-12 object-contain" />
                </div>

                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-12 gap-8">
                    <div className="max-w-lg text-left">
                        <h1 className="text-5xl font-bold text-gray-900 dark:text-gray-900 leading-tight mb-4">
                            Bienvenue dans<br />
                            <span className="text-gray-900 dark:text-gray-900">buisness Land</span>
                        </h1>

                        <p className="text-[22px] font-medium" style={{ color: "#9B924B" }}>
                            Veuillez vous connecter pour continuer
                        </p>
                    </div>

                    <img src={illustration} alt="Business Illustration" className="w-full max-w-md object-contain" />
                </div>
            </div>


            {/* RIGHT SIDE */}
            <div className="flex w-full lg:w-2/3 items-center justify-center px-6 py-12 dark:bg-[#1A1D23] transition-colors duration-300">
                <div className="w-full max-w-md bg-white dark:bg-[#21252D] p-8 sm:p-10 rounded-2xl shadow-sm dark:shadow-none dark:border dark:border-[#2E3440] transition-colors duration-300">

                    <div className="lg:hidden mb-6 flex justify-center">
                        <img src={logo} alt="Business Land Logo" className="w-10 h-10 object-contain" />
                    </div>

                    <h2 className="text-2xl md:text-3xl font-semibold mb-2 text-gray-900 dark:text-white transition-colors">Sign In 👋</h2>

                    {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

                    <div className="space-y-3 mt-6">

                        <div>
                            <label className="block text-sm font-semibold mb-1 text-gray-900 dark:text-[#C4CDD8] transition-colors">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-[#2E3440] bg-white dark:bg-[#272B35]
                   focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-700/50 focus:border-transparent
                   placeholder:text-gray-400 dark:text-[#E8ECF0] text-sm transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-1 text-gray-900 dark:text-[#C4CDD8] transition-colors">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-[#2E3440] bg-white dark:bg-[#272B35]
                   focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-700/50 focus:border-transparent
                   placeholder:text-gray-400 dark:text-[#E8ECF0] text-sm transition-colors"
                            />
                        </div>

                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 text-gray-700 dark:text-slate-400 cursor-pointer transition-colors">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    className="w-4 h-4 rounded accent-yellow-600 cursor-pointer"
                                />
                                <span>Remember me</span>
                            </label>

                            <button
                                type="button"
                                onClick={() => console.log('Forgot password clicked')}
                                className="text-gray-400 dark:text-slate-500 hover:text-gray-600 dark:hover:text-slate-300 transition"
                            >
                                Forgot password?
                            </button>
                        </div>

                        <button
                            onClick={handleSubmit}
                            disabled={loading}
                            className="w-full py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium
                 hover:bg-blue-700 transition-colors shadow-sm disabled:opacity-50"
                        >
                            {loading ? "Logging in..." : "Log In"}
                        </button>

                    </div>

                    <p className="text-center mt-4 text-sm text-gray-600 dark:text-slate-400 transition-colors">
                        Vous n'avez pas encore de compte ?{" "}
                        <span className="text-gray-400 dark:text-slate-600 font-semibold cursor-not-allowed">
                            Contactez votre administrateur
                        </span>
                    </p>


                    <div className="mt-8 text-center text-xs text-gray-500 dark:text-slate-600">
                        <p>Copyright © Business Land 2025 | Privacy Policy</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
