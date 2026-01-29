import React from 'react';
import { TrendingUp, Info } from 'lucide-react';

const InsightsPanel = ({ insights, title }) => {
  return (
    <div className="insights-panel">
      <div className="insights-header">
        <TrendingUp size={18} />
        <h3>{title || "Key Insights"}</h3>
      </div>
      
      <div className="insights-grid">
        {insights.map((insight, index) => (
          <div key={index} className="insight-card">
            <div className="insight-icon">
              <Info size={16} />
            </div>
            <div className="insight-content">
              <div className="insight-label">{insight.label}</div>
              <div className="insight-value">{insight.value}</div>
              {insight.count && (
                <div className="insight-count">Count: {insight.count}</div>
              )}
              {insight.detail && (
                <div className="insight-detail">{insight.detail}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InsightsPanel;
