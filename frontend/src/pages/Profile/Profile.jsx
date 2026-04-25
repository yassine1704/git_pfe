import React, { useState, useEffect } from 'react';
import { ChevronDown, Eye, EyeOff, AlertTriangle } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const Profile = () => {
  const location = useLocation();
  const isFirstLogin = location.state?.premiereConnexion === true;
  // --- Profile Data State ---
  const [formData, setFormData] = useState({
    username: "",
    entreprise: "",
    email: "",
    age: "",
    genre: "homme"
  });

  // --- Password Visibility State ---
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // --- Password Form State ---
  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [loadingProfile, setLoadingProfile] = useState(false);
  const [loadingPass, setLoadingPass] = useState(false);
  const [loadingAvatar, setLoadingAvatar] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [avatarPreview, setAvatarPreview] = useState("https://placehold.co/174x171");

  const API_URL = import.meta.env.VITE_API_URL;

  // Load initial data from localStorage
  useEffect(() => {
    const userString = localStorage.getItem("user") || sessionStorage.getItem("user");
    if (userString) {
      try {
        const user = JSON.parse(userString);
        setFormData(prev => ({
          ...prev,
          username: user.name || "",
          email: user.email || "",
          entreprise: user.entreprise || "",
          age: user.age || "",
          genre: user.genre || "homme"
        }));
        if (user.avatarUrl) {
          setAvatarPreview(user.avatarUrl);
        }
      } catch (err) {
        console.error("Failed to parse user data", err);
      }
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
  };

  const handleProfileSubmit = async () => {
    setLoadingProfile(true);
    setMessage({ type: "", text: "" });

    try {
      const token = localStorage.getItem("token") || sessionStorage.getItem("token");
      const res = await fetch(`${API_URL}/api/auth/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Erreur lors de la mise à jour");

      // Update local storage
      const storageUser = localStorage.getItem("user") ? "loc" : "ses";
      if (storageUser === "loc") {
         localStorage.setItem("user", JSON.stringify(data.user));
      } else {
         sessionStorage.setItem("user", JSON.stringify(data.user));
      }
      setMessage({ type: "success", text: "Profil mis à jour avec succès !" });
      
      // Refresh page after a short delay
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setLoadingProfile(false);
    }
  };

  const handlePasswordSubmit = async () => {
    setLoadingPass(true);
    setMessage({ type: "", text: "" });

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage({ type: "error", text: "La confirmation du mot de passe ne correspond pas." });
      setLoadingPass(false);
      return;
    }

    try {
      const token = localStorage.getItem("token") || sessionStorage.getItem("token");
      const res = await fetch(`${API_URL}/api/auth/password`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(passwordData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Erreur de mise à jour");

      setMessage({ type: "success", text: "Mot de passe mis à jour avec succès !" });
      setPasswordData({ oldPassword: "", newPassword: "", confirmPassword: "" }); // reset
      
      // Refresh page after a short delay
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setLoadingPass(false);
    }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Optional: preview directly before uploading
    const objUrl = URL.createObjectURL(file);
    setAvatarPreview(objUrl);

    setLoadingAvatar(true);
    try {
      const token = localStorage.getItem("token") || sessionStorage.getItem("token");
      const formDataUpload = new FormData();
      formDataUpload.append("image", file);

      const res = await fetch(`${API_URL}/api/auth/avatar`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`
        },
        body: formDataUpload,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Erreur upload image");

      setAvatarPreview(data.avatarUrl); // the final base64 string from backend

      // Update local storage
      const storageUser = localStorage.getItem("user") ? "loc" : "ses";
      const userString = storageUser === "loc" ? localStorage.getItem("user") : sessionStorage.getItem("user");
      if (userString) {
        const userObj = JSON.parse(userString);
        userObj.avatarUrl = data.avatarUrl;
        if (storageUser === "loc") localStorage.setItem("user", JSON.stringify(userObj));
        else sessionStorage.setItem("user", JSON.stringify(userObj));
      }
      
      setMessage({ type: "success", text: "Image de profil mise à jour!" });
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setLoadingAvatar(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 p-6 md:p-12 overflow-x-hidden">
      <div className="max-w-[1240px] mx-auto flex flex-col gap-10">
        
        {/* Bannière première connexion */}
        {isFirstLogin && (
          <div style={{
            background: 'linear-gradient(135deg, #fef3c7, #fffbeb)',
            border: '1.5px solid #f59e0b',
            borderRadius: '14px',
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px',
            boxShadow: '0 4px 12px rgba(245,158,11,0.15)'
          }}>
            <AlertTriangle size={22} color="#d97706" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <p style={{ fontWeight: 700, color: '#92400e', fontSize: '0.95rem', marginBottom: 4 }}>
                ⚠️ Bienvenue ! Vous devez changer votre mot de passe.
              </p>
              <p style={{ color: '#b45309', fontSize: '0.82rem' }}>
                C'est votre première connexion. Veuillez modifier votre mot de passe temporaire
                dans la section ci-dessous avant d'accéder à l'application.
              </p>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="w-full flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900 font-['Inter']">Profile</h1>
          
          {message.text && (
            <div className={`px-4 py-2 rounded-lg font-medium text-sm border ${message.type === 'success' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
              {message.text}
            </div>
          )}
        </div>

        {/* Two Column Layout (Profile info vs Password) */}
        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-12 w-full">
          
          {/* Left Column: Avatar & Profile Form */}
          <div className="w-full lg:w-[594px] px-6 py-8 sm:px-8 sm:py-10 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-zinc-200 flex flex-col justify-start items-center gap-10 shadow-sm">
            
            {/* Profile Avatar */}
            <div className="size-44 relative flex-shrink-0">
              <input 
                type="file" 
                id="avatarUpload" 
                accept="image/*" 
                style={{ display: "none" }} 
                onChange={handleAvatarChange} 
              />
              <div className={`relative size-44 rounded-2xl bg-slate-900 border overflow-hidden ${loadingAvatar ? 'opacity-50' : 'opacity-100'}`}>
                <img 
                  className="size-full object-cover" 
                  src={avatarPreview} 
                  alt="Profile" 
                />
              </div>
              
              {/* Edit Icon Button */}
              <div 
                onClick={() => document.getElementById('avatarUpload').click()}
                className="absolute right-[-10px] bottom-[-10px] sm:right-2 sm:bottom-2 size-10 bg-white border border-gray-100 hover:bg-neutral-100 cursor-pointer rounded-xl flex justify-center items-center shadow-md transition-colors"
                title="Modifier l'image (fichier ou caméra)"
              >
                <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.3507 19.2238H2.62157C2.26329 19.2238 1.96619 18.9267 1.96619 18.5685C1.96619 18.2102 2.26329 17.9131 2.62157 17.9131H18.3507C18.709 17.9131 19.0061 18.2102 19.0061 18.5685C19.0061 18.9267 18.709 19.2238 18.3507 19.2238Z" fill="var(--colors-base-primary)"/>
                  <path d="M14.0867 2.25293C14.7495 2.25729 15.4701 2.59732 16.2673 3.39453L16.2683 3.39648C17.087 4.20694 17.4118 4.92325 17.405 5.60449V5.61035C17.4049 6.26658 17.0801 6.97671 16.2683 7.78027L16.2654 7.7832L15.28 8.77637C13.1894 8.14998 11.5147 6.47662 10.8865 4.38672L11.8796 3.39453C12.6965 2.5777 13.4255 2.24865 14.0867 2.25293Z" stroke="var(--colors-base-primary)"/>
                  <path d="M9.08337 6.20898C9.10273 6.21305 9.12246 6.22606 9.13318 6.24902L9.13904 6.26172C9.201 6.38565 9.2643 6.50948 9.33044 6.63379L9.54041 7.00879C9.64816 7.19113 9.77554 7.39174 9.89587 7.54785C10.0385 7.76573 10.1975 7.95357 10.2836 8.05664V8.05762C10.3052 8.08542 10.343 8.13463 10.3666 8.16406C10.3804 8.18134 10.3994 8.20401 10.4203 8.22656C10.4275 8.23436 10.4392 8.24636 10.4545 8.26074C10.7495 8.61348 11.0736 8.92906 11.3656 9.17871C11.4041 9.21685 11.441 9.25239 11.474 9.28125C11.4914 9.29652 11.5107 9.31235 11.5297 9.32715C11.5319 9.32893 11.5377 9.33196 11.5443 9.33691C11.7044 9.47148 11.8884 9.61832 12.057 9.72949V9.73047C12.2489 9.86756 12.4451 9.99844 12.6527 10.1211V10.1201C12.9076 10.2711 13.1674 10.4019 13.4232 10.5254L13.433 10.5293L13.4418 10.5332C13.4485 10.5361 13.4528 10.5403 13.4564 10.5449C13.4606 10.5503 13.4645 10.5574 13.4662 10.5654C13.4679 10.5735 13.4676 10.5794 13.4672 10.5811L8.53552 15.5127L8.52869 15.5205C8.53318 15.5157 8.52936 15.5199 8.51306 15.5312C8.49756 15.542 8.47652 15.5549 8.45154 15.5674C8.39926 15.5935 8.35479 15.6066 8.33533 15.6104L4.98962 16.0811L4.97693 16.083C4.89917 16.0959 4.82212 16.1025 4.74548 16.1025C4.39262 16.1025 4.08696 15.9794 3.87537 15.7764C3.6347 15.5269 3.50318 15.1328 3.57068 14.6738V14.6709L4.04041 11.3418C4.0428 11.3282 4.05532 11.2827 4.08435 11.2246C4.09753 11.1982 4.11173 11.175 4.12439 11.1562C4.13056 11.1471 4.13587 11.1399 4.14001 11.1348C4.144 11.1298 4.14588 11.127 4.14587 11.127L9.05994 6.21387C9.06479 6.20901 9.0672 6.20816 9.06775 6.20801C9.06984 6.2075 9.07508 6.20729 9.08337 6.20898Z" stroke="var(--colors-base-primary)"/>
                </svg>
              </div>
            </div>

            {/* Form Inputs */}
            <div className="w-full flex-1 flex flex-col gap-6">
              
              {/* Username */}
              <div className="w-full flex flex-col">
                <label className="text-zinc-800 text-[15px] font-semibold mb-2">Username</label>
                <input 
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Username"
                  className="h-12 w-full px-4 rounded-lg shadow-sm outline outline-1 outline-zinc-200 text-zinc-800 text-sm font-medium focus:outline-blue-500 transition-all placeholder:text-zinc-300"
                />
              </div>

              {/* Nom entreprise */}
              <div className="w-full flex flex-col">
                <label className="text-zinc-800 text-[15px] font-semibold mb-2">Nom de l'entreprise</label>
                <input 
                  type="text"
                  name="entreprise"
                  value={formData.entreprise}
                  onChange={handleChange}
                  placeholder="Nom de l'entreprise"
                  className="h-12 w-full px-4 rounded-lg shadow-sm outline outline-1 outline-zinc-200 text-zinc-800 text-sm font-medium focus:outline-blue-500 transition-all placeholder:text-zinc-300"
                />
              </div>

              {/* Adresse email */}
              <div className="w-full flex flex-col">
                <label className="text-zinc-800 text-[15px] font-semibold mb-2">Adresse email</label>
                <input 
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Adresse email"
                  className="h-12 w-full px-4 rounded-lg shadow-sm outline outline-1 outline-zinc-200 text-zinc-800 text-sm font-medium focus:outline-blue-500 transition-all placeholder:text-zinc-300"
                />
              </div>

              {/* Age */}
              <div className="w-full flex flex-col">
                <label className="text-zinc-800 text-[15px] font-semibold mb-2">Age</label>
                <input 
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Age"
                  className="h-12 w-full px-4 rounded-lg shadow-sm outline outline-1 outline-zinc-200 text-zinc-800 text-sm font-medium focus:outline-blue-500 transition-all placeholder:text-zinc-300"
                />
              </div>

              {/* Genre */}
              <div className="w-full flex flex-col">
                <label className="text-zinc-800 text-[15px] font-semibold mb-2">Genre</label>
                <div className="relative w-full">
                  <select 
                    name="genre"
                    value={formData.genre}
                    onChange={handleChange}
                    className="h-12 w-full px-4 pr-10 rounded-lg shadow-sm outline outline-1 outline-zinc-200 text-zinc-800 text-sm font-medium focus:outline-blue-500 transition-all appearance-none cursor-pointer bg-white"
                  >
                    <option value="homme">Homme</option>
                    <option value="femme">Femme</option>
                    <option value="autre">Autre</option>
                  </select>
                  <div className="absolute right-4 top-3 pointer-events-none text-zinc-400">
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </div>
              </div>
              
              {/* Button Save Main */}
              <button 
                onClick={handleProfileSubmit}
                disabled={loadingProfile}
                className="mt-4 h-12 w-full text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 rounded-lg text-sm font-semibold transition-colors flex justify-center items-center shadow-sm"
              >
                {loadingProfile ? "Mise à jour..." : "Mettre à jour"}
              </button>

            </div>
          </div>

          {/* Right Column: Change Password */}
          <div className="w-full lg:w-[603px] p-6 sm:p-8 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-zinc-200 shadow-sm flex flex-col gap-6">
            
            <h2 className="text-zinc-900 text-2xl font-bold font-['Inter'] mb-2">Modifier mon mot de passe</h2>
            
            <div className="flex flex-col gap-6 w-full">
              {/* Ancien MDP */}
              <div className="w-full flex flex-col">
                <label className="text-zinc-800 text-[15px] font-semibold mb-2">Ancien mot de passe</label>
                <div className="relative w-full">
                  <input 
                    type={showOldPassword ? "text" : "password"}
                    name="oldPassword"
                    value={passwordData.oldPassword}
                    onChange={handlePasswordChange}
                    placeholder="Ancien mot de passe"
                    className="h-12 w-full pl-4 pr-12 rounded-lg shadow-sm outline outline-1 outline-zinc-200 text-zinc-800 text-sm font-medium focus:outline-blue-500 transition-all placeholder:text-zinc-300"
                  />
                  <div 
                    onClick={() => setShowOldPassword(!showOldPassword)}
                    className="absolute right-4 top-3.5 cursor-pointer text-zinc-400 hover:text-zinc-600 transition-colors"
                  >
                    {showOldPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </div>
                </div>
              </div>

              {/* Nouveau MDP */}
              <div className="w-full flex flex-col">
                <label className="text-zinc-800 text-[15px] font-semibold mb-2">Nouveau mot de passe</label>
                <div className="relative w-full">
                  <input 
                    type={showNewPassword ? "text" : "password"}
                    name="newPassword"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    placeholder="Nouveau mot de passe"
                    className="h-12 w-full pl-4 pr-12 rounded-lg shadow-sm outline outline-1 outline-zinc-200 text-zinc-800 text-sm font-medium focus:outline-blue-500 transition-all placeholder:text-zinc-300"
                  />
                  <div 
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-4 top-3.5 cursor-pointer text-zinc-400 hover:text-zinc-600 transition-colors"
                  >
                    {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </div>
                </div>
              </div>

              {/* Confirmer MDP */}
              <div className="w-full flex flex-col">
                <label className="text-zinc-800 text-[15px] font-semibold mb-2">Confirmation du nouveau mot de passe</label>
                <div className="relative w-full">
                  <input 
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    placeholder="Confirmation du nouveau mot de passe"
                    className="h-12 w-full pl-4 pr-12 rounded-lg shadow-sm outline outline-1 outline-zinc-200 text-zinc-800 text-sm font-medium focus:outline-blue-500 transition-all placeholder:text-zinc-300"
                  />
                  <div 
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-3.5 cursor-pointer text-zinc-400 hover:text-zinc-600 transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </div>
                </div>
              </div>

              {/* Button Save Password */}
              <button 
                onClick={handlePasswordSubmit}
                disabled={loadingPass}
                className="mt-2 h-12 w-full text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 rounded-lg text-sm font-semibold transition-colors flex justify-center items-center shadow-sm"
              >
                {loadingPass ? "Mise à jour..." : "Mettre à jour"}
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;
