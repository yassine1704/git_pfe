import React from 'react';
import './BudgetSelector.css';

const BudgetSelector = ({ selectedBudget, onBudgetChange, budgetOptions }) => {
  const defaultBudgetOptions = [
    {
      id: 'bas',
      label: 'Bas de gamme',
    },
    {
      id: 'moyenne',
      label: 'Moyenne gamme',
    },
    {
      id: 'haut',
      label: 'Haut de gamme',
    }
  ];

  const options = budgetOptions || defaultBudgetOptions;

  return (
  <div className="budget-selector-container">
      {options.map((option) => (
        <button
          key={option.id}
          className={`budget-btn ${selectedBudget === option.id ? 'active' : ''}`}
          onClick={() => onBudgetChange(option.id)}
        >
          {option.label}
        </button>
      ))}
  </div>
  );
};

export default BudgetSelector;