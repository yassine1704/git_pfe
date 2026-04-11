import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ for redirect after success
import illustration from "../../assets/images/auth.png";
import logo from "../../assets/images/logo.png";
import googleIcon from "../../assets/icons/google.png";
import outlookIcon from "../../assets/icons/outlook.png";
import facebookIcon from "../../assets/icons/Facebook.png";

function Register() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [agree, setagree] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        // ✅ Terms & Privacy must be accepted
        if (!agree) {
            setError("You must agree with Terms and Privacy Policy");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        setLoading(true);

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: username,
                    email,
                    password,
                    telephone: "00000000",
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.message || "Registration failed");
            } else {
                console.log("Registration successful:", data);

                // Save token if backend returns one
                if (data.token) {

                    sessionStorage.setItem("token", data.token);

                }

                // Redirect to login
                navigate("/");
            }
        } catch (err) {
            console.error("Registration error:", err);
            setError("Server error");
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

                    <h2 className="text-2xl md:text-3xl font-semibold mb-2 text-gray-900 dark:text-[#E8ECF0] transition-colors">Sign Up 👋</h2>

                    {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

                    <div className="space-y-3 mt-6">

                        {/* Username Field */}
                        <div>
                            <label className="block text-sm font-semibold mb-1 text-gray-900 dark:text-[#C4CDD8] transition-colors">Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Enter your username"
                                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-[#2E3440] bg-white dark:bg-[#272B35]
                                focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-700/50 focus:border-transparent
                                placeholder:text-gray-400 dark:text-[#E8ECF0] text-sm transition-colors"
                            />
                        </div>

                        {/* Email Field */}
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

                        {/* Password Field */}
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

                        {/* Confirm Password Field */}
                        <div>
                            <label className="block text-sm font-semibold mb-1 text-gray-900 dark:text-[#C4CDD8] transition-colors">Confirm Password</label>
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Confirm your password"
                                className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-[#2E3440] bg-white dark:bg-[#272B35]
                                focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-700/50 focus:border-transparent
                                placeholder:text-gray-400 dark:text-[#E8ECF0] text-sm transition-colors"
                            />
                        </div>

                        {/* Terms Checkbox */}
                        <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-[#8B95A5] transition-colors">
                            <input
                                type="checkbox"
                                checked={agree}
                                onChange={(e) => setagree(e.target.checked)}
                                className="w-4 h-4 rounded accent-yellow-600"
                            />
                            <span>
                                I agree with{" "}
                                <a href="/terms" className="text-[#C2B65E] dark:text-yellow-500/90 underline hover:text-yellow-500">
                                    Terms
                                </a>{" "}
                                and{" "}
                                <a href="/privacy" className="text-[#C2B65E] dark:text-yellow-500/90 underline hover:text-yellow-500">
                                    Privacy Policy
                                </a>
                            </span>
                        </div>

                        {/* Submit Button */}
                        <button
                            onClick={handleSubmit}
                            disabled={loading}
                            className="w-full py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium
                            hover:bg-blue-700 transition-colors shadow-sm disabled:opacity-50"
                        >
                            {loading ? "Signing up..." : "Sign Up"}
                        </button>

                        {/* Social Buttons */}
                        <div className="flex flex-col sm:flex-row sm:justify-start sm:gap-3 gap-2 w-full mx-auto mt-3">
                            <button className="flex-1 h-9 min-w-[70px] px-3 rounded-xl outline outline-2 outline-offset-[-1.8px] outline-zinc-200 dark:outline-slate-700 flex justify-center items-center gap-2 overflow-hidden text-xs text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition">
                                <img src={googleIcon} alt="Google" className="w-4 h-4" />
                                Google
                            </button>
                            <button className="flex-1 h-9 min-w-[70px] px-3 rounded-xl outline outline-2 outline-offset-[-1.8px] outline-zinc-200 dark:outline-slate-700 flex justify-center items-center gap-2 overflow-hidden text-xs text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition">
                                <img src={outlookIcon} alt="Outlook" className="w-4 h-4" />
                                Outlook
                            </button>
                            <button className="flex-1 h-9 min-w-[70px] px-3 rounded-xl outline outline-2 outline-offset-[-1.8px] outline-zinc-200 dark:outline-slate-700 flex justify-center items-center gap-2 overflow-hidden text-xs text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition">
                                <img src={facebookIcon} alt="Facebook" className="w-4 h-4" />
                                Facebook
                            </button>
                        </div>
                    </div>

                    {/* Sign In Link */}
                    <p className="text-center mt-4 text-sm text-gray-600 dark:text-slate-400 transition-colors">
                        Already have an account?{" "}
                        <button
                            onClick={() => navigate("/login")}
                            className="text-[#9B924B] dark:text-yellow-500/90 font-semibold hover:underline"
                        >
                            Log In
                        </button>
                    </p>

                    {/* Footer */}
                    <div className="mt-8 text-center text-xs text-gray-500 dark:text-slate-600 transition-colors">
                        <p>Copyright © Business Land 2025 | Privacy Policy</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;