// src/components/marketing/KPIs/MarketingKPIDisplay.jsx
import React, { useState, useEffect } from 'react';
import './MarketingKPIDisplay.css';

const MarketingKPIDisplay = ({ decisionId, campaigns, marketingData }) => {
  const [kpis, setKpis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (campaigns && campaigns.length > 0) {
      calculateKPIs();
    }
  }, [campaigns, marketingData]);

  const calculateKPIs = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/marketing-kpis/calculate`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            selectedCampaigns: campaigns,
            marketingData: marketingData || {},
            organizationCosts: {},
            totalRevenue: 0
          })
        }
      );

      const data = await response.json();
      
      if (data.success) {
        setKpis(data.data);
      } else {
        setError(data.message);
      }
    } catch (err) {
      console.error('Error calculating KPIs:', err);
      setError('Erreur lors du calcul des KPIs');
    } finally {
      setLoading(false);
    }
  };

  const getKPIIcon = (kpiKey) => {
    const icons = {
      notoriete: '📢',
      notePerceptionQualite: '⭐',
      investissementMarketing: '💰',
      reputation: '👍',
      traficWeb: '🌐',
      nombreLeads: '🎯',
      tauxConversion: '📈',
      cac: '💵',
      tauxEngagement: '❤️',
      nombreCampagnes: '📊',
      roi: '📉',
      ctr: '🖱️',
      positionnementSEO: '🔍',
      tauxOuvertureEmail: '📧',
      nombrePublications: '📝',
      tauxSatisfaction: '😊',
      nombrePartenariats: '🤝',
      nombreEtudesMarche: '📋'
    };
    return icons[kpiKey] || '📊';
  };

  const getKPILabel = (kpiKey) => {
    const labels = {
      notoriete: 'Notoriété',
      notePerceptionQualite: 'Perception Qualité',
      investissementMarketing: 'Investissement',
      reputation: 'Réputation',
      traficWeb: 'Trafic Web',
      nombreLeads: 'Leads Générés',
      tauxConversion: 'Taux Conversion',
      cac: 'CAC',
      tauxEngagement: 'Engagement Social',
      nombreCampagnes: 'Nb Campagnes',
      roi: 'ROI',
      ctr: 'CTR',
      positionnementSEO: 'Position SEO/SEA',
      tauxOuvertureEmail: 'Ouverture Email',
      nombrePublications: 'Publications',
      tauxSatisfaction: 'Satisfaction',
      nombrePartenariats: 'Partenariats',
      nombreEtudesMarche: 'Études Marché'
    };
    return labels[kpiKey] || kpiKey;
  };

  const formatKPIValue = (kpiKey, value) => {
    if (value === undefined || value === null) return 'N/A';

    const percentageKPIs = [
      'notoriete', 'tauxConversion', 'tauxEngagement', 
      'roi', 'ctr', 'tauxOuvertureEmail', 'tauxSatisfaction'
    ];
    
    const moneyKPIs = ['investissementMarketing', 'cac'];
    
    if (percentageKPIs.includes(kpiKey)) {
      return `${value.toFixed(2)}%`;
    }
    
    if (moneyKPIs.includes(kpiKey)) {
      return `${value.toLocaleString()} TND`;
    }
    
    if (kpiKey === 'notePerceptionQualite' || kpiKey === 'reputation') {
      return `${value.toFixed(1)}/100`;
    }
    
    if (Number.isInteger(value)) {
      return value.toLocaleString();
    }
    
    return value.toFixed(2);
  };

  const getKPIStatus = (kpiKey, value) => {
    // Define thresholds for different KPIs
    const thresholds = {
      notoriete: { good: 30, medium: 15 },
      notePerceptionQualite: { good: 70, medium: 50 },
      reputation: { good: 70, medium: 50 },
      tauxConversion: { good: 10, medium: 5 },
      tauxEngagement: { good: 5, medium: 2 },
      roi: { good: 100, medium: 0 },
      ctr: { good: 5, medium: 2 },
      tauxOuvertureEmail: { good: 25, medium: 15 },
      tauxSatisfaction: { good: 80, medium: 60 }
    };

    const threshold = thresholds[kpiKey];
    if (!threshold) return 'neutral';

    if (value >= threshold.good) return 'good';
    if (value >= threshold.medium) return 'medium';
    return 'low';
  };

  if (!campaigns || campaigns.length === 0) {
    return (
      <div className="kpi-display-empty">
        <p>Sélectionnez des campagnes pour voir les KPIs prévisionnels</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="kpi-display-loading">
        <div className="loading-spinner"></div>
        <p>Calcul des KPIs en cours...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="kpi-display-error">
        <p>❌ {error}</p>
        <button onClick={calculateKPIs} className="btn-retry">
          Réessayer
        </button>
      </div>
    );
  }

  if (!kpis) return null;

  // Group KPIs by category
  const kpiCategories = {
    'Notoriété & Image': ['notoriete', 'notePerceptionQualite', 'reputation', 'tauxSatisfaction'],
    'Performance Digitale': ['traficWeb', 'positionnementSEO', 'ctr', 'tauxOuvertureEmail'],
    'Génération & Conversion': ['nombreLeads', 'tauxConversion', 'cac'],
    'Engagement & Social': ['tauxEngagement', 'nombrePublications', 'nombrePartenariats'],
    'Financier & Stratégie': ['investissementMarketing', 'roi', 'nombreCampagnes', 'nombreEtudesMarche']
  };

  return (
    <div className="marketing-kpi-display">
      <div className="kpi-display-header">
        <h3>📊 KPIs Marketing Prévisionnels</h3>
        <button onClick={calculateKPIs} className="btn-refresh" title="Recalculer">
          🔄
        </button>
      </div>

      {Object.entries(kpiCategories).map(([category, kpiKeys]) => (
        <div key={category} className="kpi-category-section">
          <h4 className="kpi-category-title">{category}</h4>
          <div className="kpi-grid">
            {kpiKeys.map(kpiKey => {
              const value = kpis[kpiKey];
              const status = getKPIStatus(kpiKey, value);
              
              return (
                <div key={kpiKey} className={`kpi-card kpi-status-${status}`}>
                  <div className="kpi-card-header">
                    <span className="kpi-icon">{getKPIIcon(kpiKey)}</span>
                    <span className="kpi-label">{getKPILabel(kpiKey)}</span>
                  </div>
                  <div className="kpi-value">
                    {formatKPIValue(kpiKey, value)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      <div className="kpi-display-footer">
        <p className="kpi-note">
          💡 Ces KPIs sont calculés en fonction de vos campagnes sélectionnées. 
          Les résultats réels peuvent varier selon l'exécution et le contexte marché.
        </p>
      </div>
    </div>
  );
};

export default MarketingKPIDisplay;