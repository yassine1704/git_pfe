import React from 'react';
import './MarketingSummary.css';

const MarketingSummary = ({ 
  budgetTier, 
  brandName, 
  logo, 
  campaigns, 
  totalCost, 
  expectedResults, 
  onBack, 
  onConfirm 
}) => {
  
  const getBudgetLabel = (tier) => {
    const labels = {
      'bas': 'Bas de gamme',
      'moyenne': 'Moyenne gamme', 
      'haut': 'Haut de gamme'
    };
    return labels[tier] || tier;
  };

  const generatePDF = () => {
    // Here you would implement PDF generation
    alert('Génération PDF en cours...');
  };

  return (
    <div className="marketing-summary">
      <div className="summary-container">
        <header className="summary-header">
          <h1>Résumé de votre Plan Marketing</h1>
          <div className="summary-actions">
            <button className="btn-back" onClick={onBack}>
              ← Retour au formulaire
            </button>
            <button className="btn-pdf" onClick={generatePDF}>
              📄 Télécharger PDF
            </button>
          </div>
        </header>

        <div className="summary-content">
          {/* Brand Information */}
          <div className="summary-section">
            <h2>Informations de la marque</h2>
            <div className="brand-summary">
              {logo && (
                <div className="brand-logo">
                  <img src={logo} alt="Logo" />
                </div>
              )}
              <div className="brand-details">
                <div className="detail-row">
                  <span>Nom de la marque:</span>
                  <span>{brandName}</span>
                </div>
                <div className="detail-row">
                  <span>Niveau budgétaire:</span>
                  <span className={`budget-tier ${budgetTier}`}>
                    {getBudgetLabel(budgetTier)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Selected Campaigns */}
          <div className="summary-section">
            <h2>Campagnes sélectionnées ({campaigns.length})</h2>
            <div className="campaigns-summary">
              {campaigns.map((campaign, index) => (
                <div key={index} className="campaign-summary-card">
                  <h4>{campaign['Pack Name']}</h4>
                  <div className="campaign-summary-details">
                    <span>Catégorie: {campaign.Catégorie}</span>
                    <span>Prix: {campaign['Total Monthly Price (TND)'].toLocaleString()} TND/mois</span>
                    <span>Audience: {parseInt(campaign['Nombre_personnes_exposees_par_mois']).toLocaleString()}/mois</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Financial Summary */}
          <div className="summary-section">
            <h2>Résumé financier</h2>
            <div className="financial-summary">
              <div className="financial-item total">
                <span>Coût total mensuel:</span>
                <span>{totalCost.toLocaleString()} TND</span>
              </div>
              <div className="financial-item">
                <span>Coût annuel estimé:</span>
                <span>{(totalCost * 12).toLocaleString()} TND</span>
              </div>
            </div>
          </div>

          {/* Expected Results */}
          <div className="summary-section">
            <h2>Résultats attendus</h2>
            <div className="results-summary">
              <div className="result-card">
                <h4>Notoriété</h4>
                <div className="result-value">{expectedResults.notoriete}%</div>
              </div>
              <div className="result-card">
                <h4>Taux de conversion</h4>
                <div className="result-value">{expectedResults.conversion}%</div>
              </div>
              <div className="result-card">
                <h4>Portée mensuelle</h4>
                <div className="result-value">{expectedResults.reach.toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Final Actions */}
        <div className="summary-footer">
          <button className="btn-cancel" onClick={onBack}>
            Modifier
          </button>
          <button className="btn-confirm" onClick={onConfirm}>
            Valider le plan
          </button>
        </div>
      </div>
    </div>
  );
};

export default MarketingSummary;