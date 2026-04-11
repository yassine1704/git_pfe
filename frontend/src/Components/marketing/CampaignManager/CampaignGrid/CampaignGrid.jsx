import React, { useState, useEffect } from 'react';
import CampaignCard from '../CampaignCard/CampaignCard';
import axios from 'axios';
import './CampaignGrid.css';

const CampaignGrid = ({ 
  selectedBudget, 
  selectedCampaignType, 
  isVisible, 
  onCampaignSelect,
  maxSelections = 5 
}) => {
  const [selectedCampaigns, setSelectedCampaigns] = useState([]);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [campaignData, setCampaignData] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPacks();
  }, [selectedBudget]);

  const fetchPacks = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/marketing-packs?tier=${selectedBudget}`
      );
      
      if (response.data.success) {
        // Group and map data back to the format components expect
        const groupedData = {};
        response.data.data.forEach(pack => {
          const category = pack.category;
          if (!groupedData[category]) groupedData[category] = [];
          
          groupedData[category].push({
            'Pack Name': pack.packName,
            'Catégorie': pack.category,
            'Theme': pack.theme,
            'Détails des packs': pack.details,
            'Panel Types & Content': pack.panelTypesContent,
            'Total Monthly Price (TND)': pack.price,
            'Average Coverage Rate (%)': pack.coverageRate,
            'Notoriété Contribution (%)': pack.notorieteContribution,
            "Taux d'Intérêt (%)": pack.tauxInteret,
            "Taux d'Achat (%)": pack.tauxAchat,
            'Taux de Fidélisation (%)': pack.tauxFidelisation,
            'Taux de Recommandation (%)': pack.tauxRecommandation,
            'Score Image (/100)': pack.scoreImage,
            'Audience': pack.audience,
            'Vues_Ecoutes_Participants_par_jour': pack.vuesParJour,
            'Nombre_personnes_exposees_par_mois': String(pack.expositionsParMois),
            'Nom_fictif (si applicable)': pack.nomFictif,
            'Portée (Reach)': pack.digitalMetrics?.reach,
            'Nombre de Visiteurs Uniques SEO': pack.digitalMetrics?.seoVisitors,
            'Nombre de Visiteurs Uniques SEA': pack.digitalMetrics?.seaVisitors,
            'Référents Réseaux Sociaux': pack.digitalMetrics?.socialReferrals,
            'Nombre d\'Interactions par Poste': pack.digitalMetrics?.interactionsPerPost,
            'Nombre de Clics par Canal': pack.digitalMetrics?.clicksPerChannel,
            'Nombre d\'Impressions par Canal': pack.digitalMetrics?.impressionsPerChannel,
            'Taux Positionnement SEO/SEA (%)': pack.digitalMetrics?.seoSeaPositioning
          });
        });
        setCampaignData(groupedData);
      }
    } catch (error) {
      console.error('Error fetching marketing packs:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Reset selections when budget or campaign type changes
    setSelectedCampaigns([]);
    
    // Auto-expand the category if there's only one
    const campaigns = getCampaignsForBudgetAndType();
    const categories = Object.keys(campaigns);
    
    if (categories.length === 1) {
      setExpandedCategory(categories[0]);
    } else {
      setExpandedCategory(null);
    }
  }, [selectedBudget, selectedCampaignType]);

  const handleCampaignSelect = (campaign) => {
    const isAlreadySelected = selectedCampaigns.some(
      selected => selected['Pack Name'] === campaign['Pack Name']
    );

    let newSelection;
    if (isAlreadySelected) {
      // Remove from selection
      newSelection = selectedCampaigns.filter(
        selected => selected['Pack Name'] !== campaign['Pack Name']
      );
    } else {
      // Add to selection if under limit
      if (selectedCampaigns.length < maxSelections) {
        newSelection = [...selectedCampaigns, campaign];
      } else {
        // Show warning or replace oldest selection
        newSelection = [...selectedCampaigns.slice(1), campaign];
      }
    }

    setSelectedCampaigns(newSelection);
    if (onCampaignSelect) {
      onCampaignSelect(newSelection);
    }
  };

  const toggleCategory = (category) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  const getCampaignsForBudgetAndType = () => {
    const budgetData = campaignData || {};
    
    // Return specific categories based on the selected campaign type
    if (selectedCampaignType === 'Packs affichage urbain') {
      return {
        'Affichage outdoor': budgetData['Affichage outdoor'] || [],
        'Affichage indoor': budgetData['Affichage indoor'] || []
      };
    } else if (selectedCampaignType === 'Packs radio') {
      // This will be populated when you provide radio data
      return {
        'Radio': budgetData['Radio'] || []
      };
    } else if (selectedCampaignType === 'Packs TV') {
      return {
        'TV': budgetData['TV'] || []
      };
    } else if (selectedCampaignType === 'Packs événements exclusifs') {
      return {
        'Événements exclusifs': budgetData['Événements exclusifs'] || []
      };
    } else if (selectedCampaignType === 'Packs salons spécialisés') {
      return {
        'Salons spécialisés': budgetData['Salons spécialisés'] || []
      };
    } else if (selectedCampaignType === 'Packs événements privés') {
      return {
        'Événements privés': budgetData['Événements privés'] || []
      };
    } else if (selectedCampaignType === 'Packs digitaux') {
      // Show ALL digital categories when "Packs digitaux" is selected
      return {
        'Réseaux sociaux - Contenu organique': budgetData['Réseaux sociaux - Contenu organique'] || [],
        'Réseaux sociaux - Contenu sponsorisé': budgetData['Réseaux sociaux - Contenu sponsorisé'] || [],
        'Réseaux sociaux - Contenu sponsorisé avec collaboration influenceurs': budgetData['Réseaux sociaux - Contenu sponsorisé avec collaboration influenceurs'] || [],
        'Site web': budgetData['Site web'] || [],
        'Magazine en ligne': budgetData['Magazine en ligne'] || [],
        'Annuaires professionnels en ligne': budgetData['Annuaires professionnels en ligne'] || []
      };
    }
    
    // Default: return empty if no type selected
    return {};
  };

  const campaigns = getCampaignsForBudgetAndType();
  const totalCampaigns = Object.values(campaigns).flat().length;

  if (loading) {
    return (
      <div className="campaign-grid-container">
        <div className="campaign-grid-placeholder">
          <div className="placeholder-content">
             <div className="loading-spinner"></div>
             <h3>Chargement des packs...</h3>
          </div>
        </div>
      </div>
    );
  }

  if (!isVisible || totalCampaigns === 0) {
    return (
      <div className="campaign-grid-container">
        <div className="campaign-grid-placeholder">
          <div className="placeholder-content">
            <div className="placeholder-icon">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="6" width="20" height="12" rx="2"/>
                <circle cx="12" cy="12" r="2"/>
              </svg>
            </div>
            <h3>Sélectionnez un type de campagne</h3>
            <p>Choisissez un type de pack dans le menu déroulant pour voir les campagnes disponibles</p>
            <div className="budget-indicator">
              <span className={`budget-badge ${selectedBudget}`}>
                {selectedBudget === 'bas' && 'Bas de gamme'}
                {selectedBudget === 'moyenne' && 'Moyenne gamme'}
                {selectedBudget === 'haut' && 'Haut de gamme'}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="campaign-grid-container">
      <div className="campaign-grid-header">
        <div className="grid-title">
          <h2>Campagnes disponibles</h2>
          <div className="selection-counter">
            <span className="selected-count">{selectedCampaigns.length}</span>
            <span className="max-count">/ {maxSelections}</span>
            <span className="counter-label">sélectionnées</span>
          </div>
        </div>
        
        <div className="grid-filters">
          <div className="budget-indicator">
            <span className={`budget-badge ${selectedBudget}`}>
              {selectedBudget === 'bas' && 'Bas de gamme'}
              {selectedBudget === 'moyenne' && 'Moyenne gamme'}  
              {selectedBudget === 'haut' && 'Haut de gamme'}
            </span>
          </div>
          <div className="campaign-type-indicator">
            <span className="type-badge">{selectedCampaignType}</span>
          </div>
        </div>
      </div>

      <div className="campaign-categories">
        {Object.entries(campaigns).map(([category, categoryPacks]) => (
          <div key={category} className="campaign-category">
            <div 
              className="category-header"
              onClick={() => toggleCategory(category)}
            >
              <h3 className="category-title">{category}</h3>
              <div className="category-meta">
                <span className="pack-count">{categoryPacks.length} packs</span>
                <div className={`expand-icon ${expandedCategory === category ? 'expanded' : ''}`}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9l6 6 6-6"/>
                  </svg>
                </div>
              </div>
            </div>
            
            <div className={`category-content ${expandedCategory === category ? 'expanded' : ''}`}>
              <div className="campaign-grid">
                {categoryPacks.map((campaign, index) => (
                  <CampaignCard
                    key={`${campaign['Pack Name']}-${index}`}
                    pack={campaign}
                    budgetTier={selectedBudget}
                    isSelected={selectedCampaigns.some(
                      selected => selected['Pack Name'] === campaign['Pack Name']
                    )}
                    onSelect={handleCampaignSelect}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedCampaigns.length > 0 && (
        <div className="selected-campaigns-summary">
          <div className="summary-header-Grid">
            <h3>Campagnes sélectionnées ({selectedCampaigns.length})</h3>
            <button 
              className="btn-clear-all"
              onClick={() => {
                setSelectedCampaigns([]);
                if (onCampaignSelect) onCampaignSelect([]);
              }}
            >
              Tout effacer
            </button>
          </div>
          <div className="selected-campaigns-list">
            {selectedCampaigns.map((campaign, index) => (
              <div key={index} className="selected-campaign-item">
                <span className="campaign-name">{campaign['Pack Name']}</span>
                <span className="campaign-price">
                  {new Intl.NumberFormat('fr-TN', {
                    style: 'currency',
                    currency: 'TND',
                    minimumFractionDigits: 0
                  }).format(campaign['Total Monthly Price (TND)'])}
                </span>
                <button 
                  className="btn-remove"
                  onClick={() => handleCampaignSelect(campaign)}
                  title="Retirer cette campagne"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          <div className="summary-total">
            <span className="total-label">Total mensuel:</span>
            <span className="total-amount">
              {new Intl.NumberFormat('fr-TN', {
                style: 'currency',
                currency: 'TND',
                minimumFractionDigits: 0
              }).format(selectedCampaigns.reduce((sum, campaign) => 
                sum + campaign['Total Monthly Price (TND)'], 0
              ))}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default CampaignGrid;