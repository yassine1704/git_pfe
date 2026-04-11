/*CampaignCard.jsx*/
import React, { useState } from 'react';
import './CampaignCard.css';

const CampaignCard = ({ 
  pack, 
  isSelected, 
  onSelect, 
  budgetTier,
  showDetails = true 
}) => {
  const [showFullDetails, setShowFullDetails] = useState(false);

  const handleCardClick = () => {
    onSelect(pack);
  };

  const handleConfirmClick = (e) => {
    e.stopPropagation();
    if (!isSelected) {
      onSelect(pack);
    }
  };

  const handleCancelClick = (e) => {
    e.stopPropagation();
    if (isSelected) {
      onSelect(pack);
    }
  };

  const handleDetailsToggle = (e) => {
    e.stopPropagation();
    setShowFullDetails(!showFullDetails);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-TN', {
      style: 'currency',
      currency: 'TND',
      minimumFractionDigits: 0
    }).format(price);
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat('fr-TN').format(num);
  };

  const getCoverageColor = (rate) => {
    if (rate >= 30) return 'high';
    if (rate >= 15) return 'medium';
    return 'low';
  };

  // Check if this is a digital pack
  const isDigitalPack = () => {
    const digitalCategories = [
      'Réseaux sociaux - Contenu organique',
      'Réseaux sociaux - Contenu sponsorisé',
      'Réseaux sociaux - Contenu sponsorisé avec collaboration influenceurs',
      'Site web',
      'Magazine en ligne',
      'Annuaires professionnels en ligne'
    ];
    return digitalCategories.includes(pack.Catégorie);
  };

  // Function to get the appropriate label based on category
  const getViewsLabel = () => {
    const category = pack.Catégorie;
    if (category === 'Radio') {
      return 'Écoutes:';
    } else if (category === 'Événements exclusifs' || category === 'Événements privés' || category === 'Salons spécialisés') {
      return 'Participants:';
    } else {
      return 'Vues:';
    }
  };

  // Function to get number of displays based on category
  const getNumberOfDisplays = () => {
    return pack['Détails des packs']?.match(/\((\d+)x\)/)?.[1] || '5';
  };

  // Parse SEO/SEA positioning rate
  const parseSEOSEARate = () => {
    if (!pack['Taux Positionnement SEO/SEA (%)']) return null;
    const match = pack['Taux Positionnement SEO/SEA (%)'].match(/(\d+)\s*\(SEO:\s*(\d+),\s*SEA:\s*(\d+)\)/);
    if (match) {
      return {
        total: match[1],
        seo: match[2],
        sea: match[3]
      };
    }
    return null;
  };

  return (
    <div className={`campaign-card ${isSelected ? 'selected' : ''} ${budgetTier}`}>
      <div className="campaign-card-header">
        <div className="campaign-icon">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {pack.Catégorie?.includes('Affichage') && (
              <>
                <rect x="2" y="6" width="20" height="12" rx="2"/>
                <circle cx="12" cy="12" r="2"/>
              </>
            )}
            {pack.Catégorie?.includes('Événements') && (
              <>
                <path d="M8 2v4"/>
                <path d="M16 2v4"/>
                <rect x="3" y="4" width="18" height="18" rx="2"/>
                <path d="M3 10h18"/>
              </>
            )}
            {pack.Catégorie?.includes('Magazine') && (
              <>
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
              </>
            )}
            {pack.Catégorie?.includes('Radio') && (
              <>
                <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/>
                <path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/>
                <circle cx="15" cy="12" r="2"/>
              </>
            )}
            {pack.Catégorie?.includes('TV') && (
              <>
                <rect x="2" y="7" width="20" height="15" rx="2" ry="2"/>
                <polyline points="17,2 12,7 7,2"/>
              </>
            )}
            {(pack.Catégorie?.includes('Réseaux') || pack.Catégorie?.includes('Site web')) && (
              <>
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </>
            )}
            {pack.Catégorie?.includes('Salons') && (
              <>
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9,22 9,12 15,12 15,22"/>
              </>
            )}
            {pack.Catégorie?.includes('Annuaires') && (
              <>
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
                <rect x="8" y="2" width="8" height="4" rx="1" ry="1"/>
              </>
            )}
          </svg>
        </div>
        <div className="campaign-title">
          <h3>{pack['Pack Name']}</h3>
          <span className="campaign-category">{pack.Catégorie}</span>
        </div>
        <div className="campaign-price">
          <span className="price-amount">{formatPrice(pack['Total Monthly Price (TND)'])}</span>
          <span className="price-period">/mois</span>
        </div>
      </div>

      <div className="campaign-card-body">
        <div className="campaign-details">
          <div className="detail-item">
            <span className="detail-label">Nombre d'éléments:</span>
            <span className="detail-value">{getNumberOfDisplays()}</span>
          </div>
          
          <div className="detail-item">
            <span className="detail-label">Zones:</span>
            <span className="detail-value">{pack.Theme}</span>
          </div>
          
          <div className="detail-item">
            <span className="detail-label">Audience:</span>
            <span className="detail-value">{pack.Audience}</span>
          </div>
          
          <div className="detail-item">
            <span className="detail-label">Profil audience:</span>
            <span className="detail-value">{pack['Panel Types & Content']}</span>
          </div>
          
          {!isDigitalPack() && (
            <div className="detail-item">
              <span className="detail-label">{getViewsLabel()}</span>
              <span className="detail-value">{parseInt(pack['Vues_Ecoutes_Participants_par_jour']).toLocaleString()}/jour</span>
            </div>
          )}
          
          <div className="detail-item coverage-item">
            <span className="detail-label">Taux de couverture:</span>
            <span className={`detail-value coverage-${getCoverageColor(pack['Average Coverage Rate (%)'])}`}>
              {pack['Average Coverage Rate (%)']}%
            </span>
          </div>

          {/* Digital Pack Specific Metrics */}
          {isDigitalPack() && (
            <>
              <div className="detail-item digital-metric">
                <span className="detail-label">Portée totale:</span>
                <span className="detail-value">{formatNumber(pack['Portée (Reach)'])}</span>
              </div>
              
              {parseSEOSEARate() && (
                <div className="detail-item digital-metric">
                  <span className="detail-label">Positionnement SEO/SEA:</span>
                  <span className="detail-value">
                    {parseSEOSEARate().total}% (SEO: {parseSEOSEARate().seo}%, SEA: {parseSEOSEARate().sea}%)
                  </span>
                </div>
              )}
            </>
          )}
        </div>

        {showFullDetails && (
          <div className="campaign-extended-details">
            <div className="metrics-grid">
              <div className="metric-item">
                <span className="metric-label">Notoriété</span>
                <span className="metric-value">{pack['Notoriété Contribution (%)']}%</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Taux d'Intérêt</span>
                <span className="metric-value">{pack["Taux d'Intérêt (%)"]}%</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Taux d'Achat</span>
                <span className="metric-value">{pack["Taux d'Achat (%)"]}%</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Taux de Fidélisation</span>
                <span className="metric-value">{pack['Taux de Fidélisation (%)']}%</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Taux de Recommandation</span>
                <span className="metric-value">{pack['Taux de Recommandation (%)']}%</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Score Image</span>
                <span className="metric-value">{pack['Score Image (/100)']}/100</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Personnes exposées</span>
                <span className="metric-value">{parseInt(pack['Nombre_personnes_exposees_par_mois']).toLocaleString()}/mois</span>
              </div>

              {/* Digital Pack Extended Metrics */}
              {isDigitalPack() && (
                <>
                  <div className="metric-item digital-extended">
                    <span className="metric-label">Visiteurs SEO</span>
                    <span className="metric-value">{formatNumber(pack['Nombre de Visiteurs Uniques SEO'])}</span>
                  </div>
                  <div className="metric-item digital-extended">
                    <span className="metric-label">Visiteurs SEA</span>
                    <span className="metric-value">{formatNumber(pack['Nombre de Visiteurs Uniques SEA'])}</span>
                  </div>
                  <div className="metric-item digital-extended">
                    <span className="metric-label">Référents Sociaux</span>
                    <span className="metric-value">{formatNumber(pack['Référents Réseaux Sociaux'])}</span>
                  </div>
                  <div className="metric-item digital-extended full-width">
                    <span className="metric-label">Interactions/Poste</span>
                    <span className="metric-value">{pack['Nombre d\'Interactions par Poste']}</span>
                  </div>
                  <div className="metric-item digital-extended full-width">
                    <span className="metric-label">Clics par Canal</span>
                    <span className="metric-value">{pack['Nombre de Clics par Canal']}</span>
                  </div>
                  <div className="metric-item digital-extended full-width">
                    <span className="metric-label">Impressions par Canal</span>
                    <span className="metric-value">{pack['Nombre d\'Impressions par Canal']}</span>
                  </div>
                </>
              )}

              {pack['Nom_fictif (si applicable)'] && pack['Nom_fictif (si applicable)'] !== '-' && (
                <div className="metric-item venue-item">
                  <span className="metric-label">Lieu/Partenaire</span>
                  <span className="metric-value">{pack['Nom_fictif (si applicable)']}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="campaign-card-footer">
        <button 
          className="details-toggle-btn"
          onClick={handleDetailsToggle}
        >
          {showFullDetails ? 'Moins de détails' : 'Plus de détails'}
        </button>
        
        <div className="campaign-actions">
          <button className="btn-cancel" onClick={handleCancelClick}>
            Annuler
          </button>
          <button 
            className={`btn-confirm ${isSelected ? 'selected' : ''}`}
            onClick={handleConfirmClick}
          >
            {isSelected ? 'Sélectionné' : 'Confirmer'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CampaignCard;