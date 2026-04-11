// src/components/marketing/Dashboard/MarketingDashboard.jsx
import React, { useState } from 'react';
import BudgetSelector from '../BudgetSelector/BudgetSelector';
import CampaignTypeSelector from '../CampaignManager/CampaignTypeSelector/CampaignTypeSelector';
import OrganizationViewer from '../../Organization/OrganizationViewer';
import MarketingSummary from './MarketingSummary/MarketingSummary';
import MarketingChatBot from '../ChatBot/MarketingChatBot';
import MarketingKPIDisplay from '../KPIs/MarketingKPIDisplay';
import './MarketingDashboard.css';

const MarketingDashboard = () => {
  // All states
  const [selectedBudget, setSelectedBudget] = useState('bas');
  const [brandName, setBrandName] = useState('');
  const [logo, setLogo] = useState(null);
  const [selectedCampaigns, setSelectedCampaigns] = useState([]);
  const [currentView, setCurrentView] = useState('form');
  const [showKPIs, setShowKPIs] = useState(false);

  // All handlers
  const handleBudgetChange = (budgetId) => {
    setSelectedBudget(budgetId);
    setSelectedCampaigns([]);
  };

  const handleLogoUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Convert to base64 for storage
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogo(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCampaignSelect = (campaigns) => {
    setSelectedCampaigns(campaigns);
    if (campaigns.length > 0) {
      setShowKPIs(true);
    }
  };

  const calculateTotalCost = () => {
    return selectedCampaigns.reduce((total, campaign) =>
      total + campaign['Total Monthly Price (TND)'], 0
    );
  };

  const generateObjectId = () => {
    const timestamp = Math.floor(Date.now() / 1000).toString(16).padStart(8, '0');
    const randomBytes = Array.from({ length: 16 }, () =>
      Math.floor(Math.random() * 256).toString(16).padStart(2, '0')
    ).join('').substring(0, 16);
    return timestamp + randomBytes;
  };

  const handleConfirm = async () => {
    if (!brandName.trim()) {
      alert('Veuillez entrer le nom de votre marque');
      return;
    }

    if (selectedCampaigns.length === 0) {
      alert('Veuillez sélectionner au moins une campagne');
      return;
    }

    // Get user from storage (Standardized)
    const userStr = localStorage.getItem('user') || sessionStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;
    const userId = user?.id || user?._id;

    if (!userId) {
      alert('Veuillez vous reconnecter pour enregistrer vos décisions.');
      return;
    }

    let gameId = localStorage.getItem('currentGameId');
    let roundId = localStorage.getItem('currentRoundId');

    // Generate and store if missing
    if (!gameId) {
      gameId = generateObjectId();
      localStorage.setItem('currentGameId', gameId);
    }
    if (!roundId) {
      roundId = generateObjectId();
      localStorage.setItem('currentRoundId', roundId);
    }

    // Prepare decision data
    const decisionData = {
      userId: userId,
      roundId: roundId,
      gameId: gameId,
      brandName: brandName,
      logo: logo,
      budgetTier: selectedBudget,
      selectedCampaigns: selectedCampaigns.map(campaign => ({
        packName: campaign['Pack Name'],
        category: campaign['Catégorie'],
        theme: campaign['Theme'],
        totalMonthlyPrice: campaign['Total Monthly Price (TND)'],
        averageCoverageRate: campaign['Average Coverage Rate (%)'],
        notorietéContribution: campaign['Notoriété Contribution (%)'],
        tauxIntérêt: campaign["Taux d'Intérêt (%)"],
        tauxAchat: campaign["Taux d'Achat (%)"],
        tauxFidélisation: campaign['Taux de Fidélisation (%)'],
        tauxRecommandation: campaign['Taux de Recommandation (%)'],
        scoreImage: campaign['Score Image (/100)'],
        audience: campaign['Audience'],
        vuesEcoutesParticipantsParJour: campaign['Vues_Ecoutes_Participants_par_jour'],
        nombrePersonnesExposeesParMois: campaign['Nombre_personnes_exposees_par_mois'],
        nomFictif: campaign['Nom_fictif (si applicable)'],
        detailsPacks: campaign['Détails des packs'],
        panelTypesContent: campaign['Panel Types & Content']
      })),
      totalMonthlyCost: calculateTotalCost(),
      totalAnnualCost: calculateTotalCost() * 12,
      marketingData: {
        visitorsSeO: 0,
        visitorsSea: 0,
        socialMediaReferrals: 0,
        leadsSMS: 0,
        leadsGoogleAds: 0,
        leadsEvents: 0,
        leadsWebsite: 0,
        conversions: 0,
        socialMediaInteractions: 0,
        subscribers: 0,
        emailsSent: 0,
        emailsOpened: 0,
        positiveReviews: 0,
        negativeReviews: 0,
        savAmount: 0,
        avgSavCost: 100,
        numberOfPartnerships: 0,
        numberOfInfluencers: 0,
        numberOfPublications: 0,
        numberOfMarketStudies: 0,
        satisfiedCustomers: 0,
        surveyedCustomers: 0
      },
      status: 'draft'
    };

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/marketing-decisions`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(decisionData)
        }
      );

      const data = await response.json();

      if (data.success) {
        console.log('Decision saved:', data.data);
        localStorage.setItem('currentDecisionId', data.data._id);
        setCurrentView('summary');
      } else {
        alert('Erreur lors de la sauvegarde: ' + data.message);
      }
    } catch (error) {
      console.error('Error saving decision:', error);
      alert('Erreur réseau lors de la sauvegarde');
    }
  };

  const handleCancel = () => {
    if (window.confirm('Êtes-vous sûr de vouloir tout réinitialiser ?')) {
      setSelectedBudget('bas');
      setBrandName('');
      setLogo(null);
      setSelectedCampaigns([]);
      setShowKPIs(false);
      setCurrentView('form');
    }
  };

  const handleBackToForm = () => {
    setCurrentView('form');
  };

  const handleFinalConfirm = async () => {
    // User may be in localStorage (remember me) or sessionStorage (regular login)
    const userStr = localStorage.getItem('user') || sessionStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;
    const userId = user?.id || user?._id;

    if (!userId) {
      alert('Erreur: Utilisateur non identifié. Veuillez vous reconnecter.');
      return;
    }

    const decisionDetails = {
      budgetTier: selectedBudget,
      marketingData: {
        marqueName: brandName,
        logoUrl: logo
      },
      selectedCampaigns: selectedCampaigns,
      totalMonthlyCost: calculateTotalCost()
    };

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/marketing-decisions/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            status: 'confirmed',
            userId,
            decisionDetails
          })
        }
      );

      const data = await response.json();

      if (data.success) {
        alert('✅ Plan marketing validé avec succès!');
        console.log('Decision confirmed:', data.data);
        // Optionally reset or navigate
        handleCancel(); // Reset everything
      } else {
        alert('Erreur: ' + data.message);
      }
    } catch (error) {
      console.error('Error confirming decision:', error);
      alert('❌ Erreur lors de la validation');
    }
  };

  // Show Organization Structure View
  if (currentView === 'organization') {
    return (
      <div className="marketing-dashboard">
        <div className="organization-wrapper">
          <div className="organization-header">
            <button
              className="btn-back-dashboard"
              onClick={handleBackToForm}
            >
              ← Retour
            </button>
          </div>
          <OrganizationViewer />
        </div>
      </div>
    );
  }

  // Render Summary View
  if (currentView === 'summary') {
    return (
      <MarketingSummary
        budgetTier={selectedBudget}
        brandName={brandName}
        logo={logo}
        campaigns={selectedCampaigns}
        totalCost={calculateTotalCost()}
        expectedResults={{
          notoriete: selectedCampaigns.length > 0
            ? selectedCampaigns.reduce((sum, camp) => sum + camp['Notoriété Contribution (%)'], 0) / selectedCampaigns.length
            : 0,
          conversion: selectedCampaigns.length > 0
            ? selectedCampaigns.reduce((sum, camp) => sum + camp["Taux d'Achat (%)"], 0) / selectedCampaigns.length
            : 0,
          reach: selectedCampaigns.reduce((sum, camp) => sum + parseInt(camp['Nombre_personnes_exposees_par_mois']), 0)
        }}
        onBack={handleBackToForm}
        onConfirm={handleFinalConfirm}
      />
    );
  }

  // Render Form View
  return (
    <div className="marketing-dashboard">
      <div className="dashboard-container">
        <header className="dashboard-header">
          <h1>Vos décisions marketing</h1>
          <div className="header-buttons">
            <button
              className="org-structure-btn"
              onClick={() => setCurrentView('organization')}
            >
              📊 Structure Organisationnelle
            </button>
          </div>
        </header>

        <div className="dashboard-content-frame">
          <BudgetSelector
            selectedBudget={selectedBudget}
            onBudgetChange={handleBudgetChange}
          />

          <div className="branding-section">
            <div className="branding-header">
              <span className="branding-label">Branding</span>
            </div>

            <div className="branding-content">
              <div className="brand-input-group">
                <label htmlFor="marque">Marque</label>
                <input
                  id="marque"
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  className="brand-input"
                  placeholder="Entrez le nom de votre marque"
                />
              </div>

              <div className="logo-upload-group">
                <label>Logo</label>
                <div className="logo-upload-area" onClick={() => document.getElementById('logo-upload').click()}>
                  {logo ? (
                    <img src={logo} alt="Logo preview" className="logo-preview" />
                  ) : (
                    <div className="upload-placeholder">
                      <div className="upload-icon">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="7,10 12,15 17,10" />
                          <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                      </div>
                      <span className="upload-text">Cliquez pour uploader</span>
                    </div>
                  )}
                </div>
                <input
                  id="logo-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  style={{ display: 'none' }}
                />
              </div>
            </div>
          </div>

          <CampaignTypeSelector
            selectedBudget={selectedBudget}
            onCampaignSelect={handleCampaignSelect}
          />

          {/* KPI Display */}
          {showKPIs && selectedCampaigns.length > 0 && (
            <MarketingKPIDisplay
              campaigns={selectedCampaigns}
              marketingData={{}}
            />
          )}
        </div>

        <div className="action-buttons">
          <button className="btn-cancel" onClick={handleCancel}>
            Annuler
          </button>
          <button className="btn-confirm" onClick={handleConfirm}>
            Confirmer
          </button>
        </div>
      </div>

      {/* Chatbot */}
      <MarketingChatBot />
    </div>
  );
};

export default MarketingDashboard;