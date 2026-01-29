import React, { useState } from 'react';
import { FileText, Layers } from 'lucide-react';
import PNIDDashboard from './PNIDDashboard';
import IsometricDashboard from './IsometricDashboard';
import { pnidMockData, pnidMockData2 } from './data/pnidMockData';
import { isometricMockData, isometricMockData2, isometricMockData3 } from './data/isometricMockData';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('pnid');
  const [selectedPNID, setSelectedPNID] = useState(0);
  const [selectedIsometric, setSelectedIsometric] = useState(0);
  
  const pnidDocuments = [pnidMockData, pnidMockData2];
  const isometricDocuments = [isometricMockData, isometricMockData2, isometricMockData3];
  
  return (
    <div className="app">
      <header className="app-header">
        <div className="header-brand">
          <div className="logo">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <rect x="2" y="2" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="2"/>
              <path d="M8 16h16M16 8v16" stroke="currentColor" strokeWidth="2"/>
              <circle cx="16" cy="16" r="3" fill="currentColor"/>
            </svg>
          </div>
          <div className="brand-text">
            <h1>Engineering Dashboard</h1>
            <p>ML-Powered Document Analysis</p>
          </div>
        </div>
        
        <div className="header-info">
          <div className="info-badge">
            <span className="badge-label">API Status:</span>
            <span className="badge-value mock">Mock Data</span>
          </div>
          <div className="info-note">
            This dashboard demonstrates integration with a secured ML API for engineering document analysis.
            Live API access requires authentication via Bearer token.
          </div>
        </div>
      </header>
      
      <nav className="tab-navigation">
        <button 
          className={`tab-button ${activeTab === 'pnid' ? 'active' : ''}`}
          onClick={() => setActiveTab('pnid')}
        >
          <FileText size={18} />
          PNID Analysis
        </button>
        <button 
          className={`tab-button ${activeTab === 'isometric' ? 'active' : ''}`}
          onClick={() => setActiveTab('isometric')}
        >
          <Layers size={18} />
          Isometric Analysis
        </button>
      </nav>
      
      {activeTab === 'pnid' && (
        <>
          <div className="document-selector">
            <label>Select PNID Document:</label>
            <select 
              value={selectedPNID} 
              onChange={(e) => setSelectedPNID(Number(e.target.value))}
            >
              {pnidDocuments.map((doc, index) => (
                <option key={index} value={index}>
                  {doc.documentId} - {doc.metadata.totalEquipment} Equipment, {doc.metadata.totalInstruments} Instruments
                </option>
              ))}
            </select>
          </div>
          <PNIDDashboard rawData={pnidDocuments[selectedPNID]} />
        </>
      )}
      
      {activeTab === 'isometric' && (
        <>
          <div className="document-selector">
            <label>Select Isometric Drawing:</label>
            <select 
              value={selectedIsometric} 
              onChange={(e) => setSelectedIsometric(Number(e.target.value))}
            >
              {isometricDocuments.map((doc, index) => (
                <option key={index} value={index}>
                  {doc.documentId} - Line {doc.lineNumber} ({doc.metadata.totalElements} elements)
                </option>
              ))}
            </select>
          </div>
          <IsometricDashboard rawData={isometricDocuments[selectedIsometric]} />
        </>
      )}
      
      <footer className="app-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>About This Dashboard</h4>
            <p>
              This application demonstrates a React-based engineering dashboard that processes ML API outputs 
              for PNID and Isometric drawings. The dashboard normalizes inconsistent data, provides interactive 
              visualizations, and enables data export for further analysis.
            </p>
          </div>
          <div className="footer-section">
            <h4>Technologies Used</h4>
            <ul>
              <li>React 18 with Vite</li>
              <li>Recharts for data visualization</li>
              <li>Lucide React for icons</li>
              <li>Custom data normalization utilities</li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>API Integration Note</h4>
            <p>
              In production, this dashboard would connect to the secured ML API at 
              <code>https://testing.asets.io/v1</code> using Bearer token authentication. 
              The current implementation uses realistic mock data that mirrors the API response structure.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
