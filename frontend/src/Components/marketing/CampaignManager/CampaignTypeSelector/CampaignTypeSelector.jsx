import React, { useState } from 'react';
import CampaignGrid from '../CampaignGrid/CampaignGrid';
import './CampaignTypeSelector.css';

const CampaignTypeSelector = ({ selectedBudget, onCampaignSelect }) => {
  const [expandedType, setExpandedType] = useState(null);

  const campaignTypes = [
    'Packs affichage urbain',
    'Packs événements exclusifs',
    'Packs radio', 
    'Packs TV',  
    'Packs salons spécialisés', 
    'Packs événements privés',
    'Packs digitaux'
  ];

  const handleButtonClick = (type) => {
    if (expandedType === type) {
      // If clicking the same button, collapse it
      setExpandedType(null);
    } else {
      // Expand the clicked button and show its content
      setExpandedType(type);
    }
  };

  return (
    <div className="campaign-type-section">
      <div className="campaign-type-container">
        {campaignTypes.map((type) => (
          <div key={type} className="campaign-type-group">
            <button
              className={`campaign-type-btn ${expandedType === type ? 'expanded' : ''}`}
              onClick={() => handleButtonClick(type)}
            >
              <span className="campaign-type-text">{type}</span>
              <span className={`campaign-type-arrow ${expandedType === type ? 'rotated' : ''}`}>
                {'>'}
              </span>
            </button>
                     
            {/* Campaign Grid appears directly under each button */}
            {expandedType === type && (
              <div className="campaign-grid-wrapper">
                <CampaignGrid
                  selectedBudget={selectedBudget}
                  selectedCampaignType={type}
                  isVisible={true}
                  onCampaignSelect={onCampaignSelect}
                  maxSelections={5}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CampaignTypeSelector;