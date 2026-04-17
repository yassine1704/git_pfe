import React, { useState } from "react";
import Chatbot from "../../Components/BanqueChatBot/BanqueChatBot.jsx";
import { CheckCircle, AlertCircle, Info } from "lucide-react";
import "./styles/Budgetisation.css";

export default function Budgetisation() {
  return (
    <div className="banking-content-wrapper">
      <div className="content-layout">
        <div className="content-main">
          <h2 className="bilan-title">Tableau de Budgétisation</h2>
          <div className="bilan-table">
            <div className="bilan-header bilan-row">
              <div className="bilan-cell">Ligne Budgétaire</div>
              <div className="bilan-cell">Décision N-1</div>
              <div className="bilan-cell">Réalisation N</div>
              <div className="bilan-cell">Écart</div>
              <div className="bilan-cell">Décision N</div>
            </div>

            {[
              ["Budget des ventes", "100 000", "98 000", "-2 000", "105 000"],
              ["Budget de production", "80 000", "82 000", "+2 000", "85 000"],
              ["Budget des ressources humaines", "70 000", "72 000", "+2 000", "75 000"],
              ["Budget marketing", "40 000", "39 000", "-1 000", "45 000"],
            ].map(([ligne, n1, real, ecart, n], index) => (
              <div className="bilan-row" key={index}>
                <div className="bilan-cell">{ligne}</div>
                <div className="bilan-cell">{n1}</div>
                <div className="bilan-cell">{real}</div>
                <div className="bilan-cell">{ecart}</div>
                <div className="bilan-cell">{n}</div>
              </div>
            ))}

            <div className="bilan-row bilan-total">
              <div className="bilan-cell"><strong>Budget synthétique</strong></div>
              <div className="bilan-cell"><strong>290 000</strong></div>
              <div className="bilan-cell"><strong>291 000</strong></div>
              <div className="bilan-cell"><strong>+1 000</strong></div>
              <div className="bilan-cell"><strong>310 000</strong></div>
            </div>
          </div>
        </div>

        <div className="right-sidebar">
          <h3 className="right-sidebar-title">Conseils de l'expert</h3>
          <div className="expert-tips">
            <div className="expert-tip warning">
              <AlertCircle className="expert-tip-icon" />
              <div className="expert-tip-content">
                <p className="expert-tip-text">Respectez vos budgets</p>
                <p className="expert-tip-subtitle">Les écarts importants pénalisent votre note.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="footer-tutorial">
          <span>📘 Tutoriel Budgétisation</span> <Info style={{ marginLeft: "0.5rem" }} />
        </div>
      </footer>
      <Chatbot />
    </div>
  );
}
