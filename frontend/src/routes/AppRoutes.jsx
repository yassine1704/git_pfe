import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";

import Login from "../pages/auth/login";
import Register from "../pages/auth/register";
import ListGames from "../pages/ListGames/ListGames";
import DirectionCommerciale from "../pages/DirectionCommerciale/DirectionCommerciale";
import RecettesDepenses from "../pages/Finance/RecettesDepenses";
import BilanFinancier from "../pages/Finance/BilanFinancier";
import CompteResultat from "../pages/Finance/CompteResultat";
import Banque from "../pages/Banque/Banque";
import Bourse from "../pages/Bourse/Bourse";
import PageRH from "../pages/ACTIVITeSDESOUTIEN/DirectionGenerale";

import ProductionDecision from "../pages/Production/ProductionDecision";
import PurchaseDepartment from "../pages/Production/PurchaseDepartment";
import RDDecision from "../pages/ACTIVITeSDESOUTIEN/RDDecision";
import GraphFinancier from "../pages/GraphFinancier";
import Comptabilite from "../pages/Comptabilite";
import Bilan from "../pages/Banque/Bilan";
import Budgetisation from "../pages/Banque/Budgetisation";
import SoldeInntermediaire from "../pages/Banque/SoldeInntermediaire";
import FinanceDash from "../pages/Banque/financeDash";
import FournisseurMachine from "../pages/FournisseurMachine";
import Dashboard from "../pages/Dashboard/Dashboard";
import DashboardSuperAdmin from "../pages/SuperAdmin/Dashboard/Dashboard";
import DashboardAdmin from "../pages/Admin/Dadhboard/dashboard";
import AjoutArticle from "../pages/SuperAdmin/articles/articleForm";
import ArticlesList from "../pages/SuperAdmin/articles/ArticlesList";
import EditArticle from "../pages/SuperAdmin/articles/EditArticle";
import ListEvenement from "../pages/SuperAdmin/evenement/ListEvenement";
import GererUtilisateurs from "../pages/SuperAdmin/GererUtilisateurs/GererUtilisateurs";
import Achat from "../pages/Achat/achat";
import Qualite from "../pages/Qualite/qualite.jsx";
import Logistique from "../pages/Logistique/logistique.jsx";
import Marketing from "../pages/Marketing/Marketing";
import Profile from "../pages/Profile/Profile";
import Chat from "../pages/Chat/Chat";


// ✅ RoleProtectedRoute Component
const RoleProtectedRoute = ({ allowedRoles }) => {
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");
  const userString = localStorage.getItem("user") || sessionStorage.getItem("user");
  const user = userString ? JSON.parse(userString) : null;

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && (!user || !allowedRoles.includes(user.role))) {
    const isStaff = user?.role === "admin" || user?.role === "super admin";
    return <Navigate to={isStaff ? "/Dashboard-super-admin" : "/Dashboards"} replace />;
  }

  return <Outlet />;
};

import CalendrierEvenement from "../pages/ProjectManagement/CalendrierEvenement";
import Calculator from "../pages/ProjectManagement/Calculator";

function AppRoutes() {
  return (
    <Router>
      <Routes>
        {/* Auth layout (public pages) */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Main app layout (protected) */}
        <Route
          path="/"
          element={
            <RoleProtectedRoute />
          }
        >
          <Route element={<MainLayout />}>
            {/* Super admin & Admin shared routes */}
            <Route element={<RoleProtectedRoute allowedRoles={['admin', 'super admin']} />}>
              <Route path="Dashboard-super-admin" element={<DashboardSuperAdmin />} />
              <Route path="Dashboard-admin" element={<DashboardAdmin />} />
              <Route path="add-article" element={<AjoutArticle />} />
              <Route path="list-article" element={<ArticlesList />} />
              <Route path="/article/edit/:id" element={<EditArticle />} />
              <Route path="List-Evenement" element={<ListEvenement />} />
            </Route>

            {/* Super admin ONLY routes */}
            <Route element={<RoleProtectedRoute allowedRoles={['super admin']} />}>
              <Route path="super-admin/users" element={<GererUtilisateurs />} />
            </Route>

            {/* Joueur specific routes (Decision making & gameplay) */}
            <Route element={<RoleProtectedRoute allowedRoles={['joueur']} />}>
              <Route path="Dashboards" element={<Dashboard />} />
              <Route path="ListGames" element={<ListGames />} />
              <Route path="DirectionCommerciale" element={<DirectionCommerciale />} />
              <Route path="PageRH" element={<PageRH />} />
              <Route path="rnd" element={<RDDecision />} />
              <Route path="ProductionDecision" element={<ProductionDecision />} />
              <Route path="PurchaseDepartment" element={<PurchaseDepartment />} />
              <Route path="RecettesDepenses" element={<RecettesDepenses />} />
              <Route path="BilanFinancier" element={<BilanFinancier />} />
              <Route path="CompteResultat" element={<CompteResultat />} />
              <Route path="Banque" element={<Banque />} />
              <Route path="Bourse" element={<Bourse />} />
              <Route path="rnCardfinanced" element={<GraphFinancier />} />
              <Route path="Comptabilite" element={<Comptabilite />} />
              <Route path="Bilan" element={<Bilan />} />
              <Route path="Budgetisation" element={<Budgetisation />} />
              <Route path="SIG" element={<SoldeInntermediaire />} />
              <Route path="FinanceDash" element={<FinanceDash />} />
              <Route path="marketing" element={<Marketing />} />
              <Route path="FournisseurMachine" element={<FournisseurMachine />} />
              <Route path="achat" element={<Achat />} />
              <Route path="qualite" element={<Qualite />} />
              <Route path="logistique" element={<Logistique />} />
              <Route path="Calendrier-Evenement" element={<CalendrierEvenement />} />
              <Route path="Calculator" element={<Calculator />} />
              <Route path="chat" element={<Chat />} />
            </Route>

            {/* Route Profile accessible à tous les rôles authentifiés */}
            <Route path="profile" element={<Profile />} />

            {/* Default redirect based on role */}
            <Route index element={<Navigate to="Dashboards" replace />} />
          </Route>
        </Route>

        {/* Catch-all: redirect unknown routes to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default AppRoutes;
