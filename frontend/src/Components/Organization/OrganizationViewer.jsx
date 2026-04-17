import React, { useState, useEffect } from 'react';
import './OrganizationViewer.css';

const OrganizationViewer = () => {
  const [ranges, setRanges] = useState([]);
  const [selectedRange, setSelectedRange] = useState('');
  const [structure, setStructure] = useState(null);
  const [costs, setCosts] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch available revenue ranges
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/organization/ranges`)
      .then(res => res.json())
      .then(data => setRanges(data))
      .catch(err => console.error('Error fetching ranges:', err));
  }, []);

  // Fetch structure when range is selected
  const handleRangeSelect = async (range) => {
    setSelectedRange(range);
    setLoading(true);
    
    try {
      // Fetch structure
      const structureRes = await fetch(`${import.meta.env.VITE_API_URL}/api/organization/structure/${range}`);
      const structureData = await structureRes.json();
      setStructure(structureData);
      
      // Fetch costs
      const costsRes = await fetch(`${import.meta.env.VITE_API_URL}/api/organization/costs/${range}`);
      const costsData = await costsRes.json();
      setCosts(costsData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="organization-viewer">
      <h2>Structure Organisationnelle Marketing</h2>
      
      {/* Revenue Range Selector */}
      <div className="range-selector">
        <h3>Choisir l'intervalle de chiffre d'affaires:</h3>
        <div className="range-buttons">
          {ranges.map(range => (
            <button
              key={range.key}
              className={`range-btn ${selectedRange === range.key ? 'active' : ''}`}
              onClick={() => handleRangeSelect(range.key)}
            >
              {range.range}
            </button>
          ))}
        </div>
      </div>

      {loading && <div className="loading">Chargement...</div>}

      {/* Structure Display */}
      {structure && (
        <div className="structure-display">
          <h3>Structure pour {structure.revenueRange}</h3>
          
          {/* Cost Summary */}
          {costs && (
            <div className="cost-summary">
              <div className="cost-item">
                <span>Coût total salaires:</span>
                <span>{costs.totalSalaryCost.toLocaleString()} TND</span>
              </div>
              <div className="cost-item">
                <span>Coût total formation:</span>
                <span>{costs.totalTrainingCost.toLocaleString()} TND</span>
              </div>
              <div className="cost-item total">
                <span>Coût total:</span>
                <span>{costs.totalCost.toLocaleString()} TND</span>
              </div>
            </div>
          )}

          {/* Levels */}
          <div className="levels-container">
            {structure.levels.map(level => (
              <div key={level.level} className="level-card">
                <h4>Niveau {level.level} - {level.role}</h4>
                <div className="level-details">
                  <div className="detail-section">
                    <h5>Responsabilités:</h5>
                    <ul>
                      {level.responsibilities.map((resp, index) => (
                        <li key={index}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="detail-section">
                    <h5>Effectif:</h5>
                    <span>{level.staff}</span>
                  </div>
                  
                  <div className="detail-section">
                    <h5>Salaire:</h5>
                    <span>{level.salary} TND/tour</span>
                  </div>
                  
                  <div className="detail-section">
                    <h5>Logiciels utilisés:</h5>
                    <ul>
                      {level.software.map((soft, index) => (
                        <li key={index}>{soft}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="detail-section">
                    <h5>Budget formation:</h5>
                    <span>{level.trainingBudget} TND/collaborateur/tour</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default OrganizationViewer;