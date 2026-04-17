import React, { useState } from 'react';
import Chatbot from "../../Components/BanqueChatBot/BanqueChatBot.jsx";
import { CheckCircle, AlertCircle, Info, ArrowRight } from "lucide-react";
import "./styles/financeDash.css";

const RingChart = ({ colors, values }) => {
  const total = values.reduce((sum, val) => sum + val, 0);
  let currentAngle = -90;

  return (
    <svg width="126" height="126" viewBox="0 0 126 126">
      {values.map((value, index) => {
        const percentage = value / total;
        const angle = percentage * 360;
        const startAngle = currentAngle;
        const endAngle = currentAngle + angle;
        const radius = 45;
        const centerX = 63;
        const centerY = 63;
        const startX = centerX + radius * Math.cos((startAngle * Math.PI) / 180);
        const startY = centerY + radius * Math.sin((startAngle * Math.PI) / 180);
        const endX = centerX + radius * Math.cos((endAngle * Math.PI) / 180);
        const endY = centerY + radius * Math.sin((endAngle * Math.PI) / 180);
        const largeArcFlag = angle > 180 ? 1 : 0;
        const pathData = [`M ${centerX} ${centerY}`, `L ${startX} ${startY}`, `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}`, 'Z'].join(' ');
        currentAngle += angle;
        return <path key={index} d={pathData} fill={colors[index]} stroke="white" strokeWidth="2" />;
      })}
      <circle cx="63" cy="63" r="25" fill="white" />
    </svg>
  );
};

const Dashboard = () => {
  const [selectedKPI, setSelectedKPI] = useState("Ratio d’endettement");

  const cards = [
    { title: "Résultat net", value: "2,420 TND", trend: "3.3%", colorSet: ['#167ABC', '#4494C9', '#9FC9E4'], values: [7660, 2820, 5120] },
    { title: "Cash-flow", value: "6,420 TND", trend: "5.1%", colorSet: ['#746D38', '#C2B65E', '#DAD39E'], values: [4000, 2000, 420] }
  ];

  return (
    <div className="banking-content-wrapper">
      <div className="content-layout">
        <div className="content-main">
          <div className="breadcrumb">
            <span className="breadcrumb-item">Jeux</span>
            <ArrowRight className="breadcrumb-separator" size={16} color="#A1A1AA" />
            <span className="breadcrumb-item active">Finance Dashboard</span>
          </div>

          <div className="dashboard-container">
            <div className="stats-container">
              {cards.map((card, i) => (
                <div className="stat-card" key={i}>
                  <div className="card-header">
                    <h3 className="card-title">{card.title}</h3>
                  </div>
                  <div className="value-container">
                    <h2 className="main-value">{card.value}</h2>
                    <div className="trend-chip">
                      <span className="trend-text">{card.trend}</span>
                    </div>
                  </div>
                  <div className="chart-container">
                    <div className="ring-chart">
                      <RingChart colors={card.colorSet} values={card.values} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="right-sidebar">
          <h3 className="right-sidebar-title">Conseils de l'expert</h3>
          <p>Le dashboard vous donne une vue d'ensemble de votre santé financière.</p>
        </div>
      </div>
      <Chatbot />
    </div>
  );
};

export default Dashboard;
