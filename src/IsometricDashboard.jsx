import React, { useState, useMemo } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import FilterPanel from './FilterPanel';
import InsightsPanel from './InsightsPanel';
import ExportPanel from './ExportPanel';
import { 
  normalizeIsometricData, 
  aggregateByField, 
  countsToChartData, 
  filterData,
  generateIsometricInsights 
} from './utils/dataUtils';

const COLORS = ['#2563eb', '#7c3aed', '#db2777', '#ea580c', '#ca8a04', '#16a34a', '#0891b2', '#4f46e5'];

const IsometricDashboard = ({ rawData }) => {
  const [filters, setFilters] = useState({});
  
  // Normalize the data once
  const normalizedData = useMemo(() => normalizeIsometricData(rawData), [rawData]);
  
  // Apply filters
  const filteredElements = useMemo(() => {
    const elementFilters = {};
    if (filters.elementType && filters.elementType !== 'all') {
      elementFilters.type = filters.elementType;
    }
    if (filters.material && filters.material !== 'all') {
      elementFilters.material = filters.material;
    }
    return filterData(normalizedData.elements, elementFilters);
  }, [normalizedData.elements, filters]);
  
  // Chart data
  const elementsByType = useMemo(() => {
    const counts = aggregateByField(filteredElements, 'type');
    return countsToChartData(counts);
  }, [filteredElements]);
  
  const elementsByMaterial = useMemo(() => {
    const elementsWithMaterial = filteredElements.filter(e => e.material);
    const counts = aggregateByField(elementsWithMaterial, 'material');
    return countsToChartData(counts);
  }, [filteredElements]);
  
  // Pipe length analysis
  const pipeLengthData = useMemo(() => {
    const pipes = filteredElements.filter(e => e.type === 'pipe' && e.length);
    return pipes.map((p, index) => ({
      name: `Pipe ${index + 1}`,
      length: p.length,
      diameter: p.diameter
    }));
  }, [filteredElements]);
  
  // Fitting type distribution
  const fittingTypes = useMemo(() => {
    const fittings = filteredElements.filter(e => 
      ['elbow', 'tee', 'reducer', 'flange'].includes(e.type)
    );
    const counts = aggregateByField(fittings, 'type');
    return countsToChartData(counts);
  }, [filteredElements]);
  
  // Available filter options
  const availableOptions = useMemo(() => ({
    elementTypes: [...new Set(normalizedData.elements.map(e => e.type))].sort(),
    materials: [...new Set(normalizedData.elements.filter(e => e.material).map(e => e.material))].sort()
  }), [normalizedData]);
  
  // Insights
  const insights = useMemo(() => generateIsometricInsights(normalizedData), [normalizedData]);
  
  const handleFilterChange = (key, value) => {
    if (key === 'reset') {
      setFilters({});
    } else {
      setFilters(prev => ({ ...prev, [key]: value }));
    }
  };
  
  // Export data
  const exportData = useMemo(() => {
    return filteredElements.map(e => ({
      ...e,
      lineNumber: rawData.lineNumber
    }));
  }, [filteredElements, rawData.lineNumber]);
  
  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Isometric Dashboard</h1>
          <p className="document-id">
            Document: {rawData.documentId} | Line: {rawData.lineNumber}
          </p>
          <div className="stats-bar">
            <div className="stat">
              <span className="stat-value">{filteredElements.length}</span>
              <span className="stat-label">Elements</span>
            </div>
            <div className="stat">
              <span className="stat-value">{rawData.metadata?.lineSize || 'N/A'}</span>
              <span className="stat-label">Line Size</span>
            </div>
            <div className="stat">
              <span className="stat-value">{rawData.metadata?.linePressureClass || 'N/A'}</span>
              <span className="stat-label">Pressure Class</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="dashboard-layout">
        <div className="sidebar">
          <FilterPanel 
            filters={filters}
            onFilterChange={handleFilterChange}
            availableOptions={availableOptions}
            type="isometric"
          />
          
          <ExportPanel 
            data={exportData}
            filename={`isometric_${rawData.lineNumber}`}
            dataType="Isometric Data"
          />
        </div>
        
        <div className="main-content">
          <InsightsPanel insights={insights} title="Isometric Insights" />
          
          <div className="charts-grid">
            <div className="chart-card">
              <h3>Element Distribution by Type</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={elementsByType}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => value.replace(/_/g, ' ')}
                  />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ background: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                    labelFormatter={(value) => value.replace(/_/g, ' ')}
                  />
                  <Bar dataKey="value" fill="#2563eb" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            
            <div className="chart-card">
              <h3>Material Breakdown</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={elementsByMaterial}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {elementsByMaterial.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            {pipeLengthData.length > 0 && (
              <div className="chart-card">
                <h3>Pipe Segment Lengths</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={pipeLengthData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} label={{ value: 'Length (ft)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip 
                      contentStyle={{ background: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                      formatter={(value, name) => {
                        if (name === 'length') return [`${value} ft`, 'Length'];
                        return [value, name];
                      }}
                    />
                    <Bar dataKey="length" fill="#16a34a" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
            
            {fittingTypes.length > 0 && (
              <div className="chart-card">
                <h3>Fitting Type Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={fittingTypes}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {fittingTypes.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ background: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
          
          <div className="table-section">
            <h3>Element Details</h3>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Type</th>
                    <th>Material</th>
                    <th>Size/Diameter</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredElements.map((elem, index) => (
                    <tr key={index}>
                      <td className="tag-cell">{elem.id}</td>
                      <td>{elem.type.replace(/_/g, ' ')}</td>
                      <td>
                        {elem.material ? (
                          <span className="material-badge">{elem.material}</span>
                        ) : (
                          <span className="na-text">N/A</span>
                        )}
                      </td>
                      <td>{elem.diameter || elem.size || 'N/A'}</td>
                      <td className="details-cell">
                        {elem.length && `Length: ${elem.length}${elem.unit || ''}`}
                        {elem.quantity && `Qty: ${elem.quantity}`}
                        {elem.angle && `Angle: ${elem.angle}°`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IsometricDashboard;
