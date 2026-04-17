import React from "react";
import Chatbot from "../../Components/BanqueChatBot/BanqueChatBot.jsx";
import { BarChart, TrendingUp, ArrowRight, CheckCircle, AlertCircle, Info } from "lucide-react";
import "./styles/Comptabilite.css";

export default function SoldeInntermediaire() {
  return (
    <div className="banking-content-wrapper">
      <div className="content-layout">
        <div className="content-main">
          <div className="breadcrumb">
            <span className="breadcrumb-item">Jeux</span>
            <ArrowRight className="breadcrumb-separator" size={16} color="#A1A1AA" />
            <span className="breadcrumb-item active">SIG</span>
          </div>

          <h1 className="page-title">Solde Intermediaire de Gestion</h1>

          <div className="financial-sections">
            <div className="finance-section">
              <div className="section-header">
                <div className="section-icon">
                  <BarChart color="#126296" size={28} />
                </div>
                <div className="section-title">Chiffre d'affaires (CA)</div>
              </div>
              <div className="section-item">
                <div className="item-label">Ventes HT</div>
                <div className="item-value">1 250 000 TND</div>
              </div>

              <div className="section-spacing">
                <div className="section-header">
                  <div className="section-icon">
                    <TrendingUp color="#126296" size={28} />
                  </div>
                  <div className="section-title">Marge Commerciale</div>
                </div>
                <div className="section-item">
                  <div className="item-label">Calculée</div>
                  <div className="item-value">450 000 TND</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="right-sidebar">
          <h3 className="right-sidebar-title">Conseils de l'expert</h3>
          <div className="expert-tips">
            <div className="expert-tip success">
              <CheckCircle className="expert-tip-icon" />
              <div className="expert-tip-content">
                <p className="expert-tip-text">Analysez vos marges</p>
                <p className="expert-tip-subtitle">Chaque point de pourcentage compte.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="footer-tutorial">
          <span>📘 Tutoriel SIG</span>
          <Info style={{ marginLeft: "0.5rem" }} />
        </div>
      </footer>
      <Chatbot />
    </div>
  );
}
