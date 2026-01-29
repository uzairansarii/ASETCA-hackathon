import React, { useState } from 'react';
import { Download, FileJson, FileSpreadsheet } from 'lucide-react';
import { exportToCSV, exportToJSON } from './utils/dataUtils';

const ExportPanel = ({ data, filename, dataType }) => {
  const [exportFormat, setExportFormat] = useState('csv');
  
  const handleExport = () => {
    const timestamp = new Date().toISOString().split('T')[0];
    const fullFilename = `${filename}_${timestamp}`;
    
    if (exportFormat === 'csv') {
      exportToCSV(data, `${fullFilename}.csv`);
    } else {
      exportToJSON(data, `${fullFilename}.json`);
    }
  };
  
  return (
    <div className="export-panel">
      <div className="export-header">
        <Download size={18} />
        <h3>Export Data</h3>
      </div>
      
      <div className="export-controls">
        <div className="export-info">
          <span className="export-count">{data.length} items</span>
          <span className="export-type">{dataType}</span>
        </div>
        
        <div className="format-selector">
          <button 
            className={`format-btn ${exportFormat === 'csv' ? 'active' : ''}`}
            onClick={() => setExportFormat('csv')}
          >
            <FileSpreadsheet size={16} />
            CSV
          </button>
          <button 
            className={`format-btn ${exportFormat === 'json' ? 'active' : ''}`}
            onClick={() => setExportFormat('json')}
          >
            <FileJson size={16} />
            JSON
          </button>
        </div>
        
        <button 
          className="export-btn"
          onClick={handleExport}
          disabled={!data || data.length === 0}
        >
          <Download size={16} />
          Export as {exportFormat.toUpperCase()}
        </button>
      </div>
    </div>
  );
};

export default ExportPanel;
