import React, { useState, useMemo } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import FilterPanel from './FilterPanel';
import InsightsPanel from './InsightsPanel';
import ExportPanel from './ExportPanel';
import { 
  normalizePNIDData, 
  aggregateByField, 
  countsToChartData, 
  filterData,
  generatePNIDInsights 
} from './utils/dataUtils';

const COLORS = ['#2563eb', '#7c3aed', '#db2777', '#ea580c', '#ca8a04', '#16a34a', '#0891b2', '#4f46e5'];

const PNIDDashboard = ({ rawData }) => {
  const [filters, setFilters] = useState({});
  
  // Normalize the data once
  const normalizedData = useMemo(() => normalizePNIDData(rawData), [rawData]);
  
  // Apply filters
  const filteredEquipment = useMemo(() => {
    const equipmentFilters = {};
    if (filters.equipmentType && filters.equipmentType !== 'all') {
      equipmentFilters.type = filters.equipmentType;
    }
    if (filters.material && filters.material !== 'all') {
      equipmentFilters.material = filters.material;
    }
    return filterData(normalizedData.equipments, equipmentFilters);
  }, [normalizedData.equipments, filters]);
  
  const filteredInstruments = useMemo(() => {
    const instrumentFilters = {};
    if (filters.instrumentType && filters.instrumentType !== 'all') {
      instrumentFilters.type = filters.instrumentType;
    }
    return filterData(normalizedData.instruments, instrumentFilters);
  }, [normalizedData.instruments, filters]);
  
  const filteredLines = useMemo(() => {
    const lineFilters = {};
    if (filters.material && filters.material !== 'all') {
      lineFilters.material = filters.material;
    }
    return filterData(normalizedData.lines, lineFilters);
  }, [normalizedData.lines, filters]);
  
  // Chart data
  const equipmentByType = useMemo(() => {
    const counts = aggregateByField(filteredEquipment, 'type');
    return countsToChartData(counts);
  }, [filteredEquipment]);
  
  const instrumentByType = useMemo(() => {
    const counts = aggregateByField(filteredInstruments, 'type');
    return countsToChartData(counts);
  }, [filteredInstruments]);
  
  const lineMaterialDistribution = useMemo(() => {
    const counts = aggregateByField(filteredLines, 'material');
    return countsToChartData(counts);
  }, [filteredLines]);
  
  const lineSizeDistribution = useMemo(() => {
    const sizes = filteredLines.map(l => ({ size: l.size, count: 1 }));
    const sizeMap = {};
    sizes.forEach(s => {
      sizeMap[s.size] = (sizeMap[s.size] || 0) + 1;
    });
    return Object.entries(sizeMap)
      .map(([size, count]) => ({ name: size, value: count }))
      .sort((a, b) => {
        const aNum = parseFloat(a.name);
        const bNum = parseFloat(b.name);
        return aNum - bNum;
      });
  }, [filteredLines]);
  
  // Available filter options
  const availableOptions = useMemo(() => ({
    equipmentTypes: [...new Set(normalizedData.equipments.map(e => e.type))].sort(),
    instrumentTypes: [...new Set(normalizedData.instruments.map(i => i.type))].sort(),
    materials: [...new Set([
      ...normalizedData.equipments.map(e => e.material),
      ...normalizedData.lines.map(l => l.material)
    ])].sort()
  }), [normalizedData]);
  
  // Insights
  const insights = useMemo(() => generatePNIDInsights(normalizedData), [normalizedData]);
  
  const handleFilterChange = (key, value) => {
    if (key === 'reset') {
      setFilters({});
    } else {
      setFilters(prev => ({ ...prev, [key]: value }));
    }
  };
  
  // Export data
  const exportData = useMemo(() => {
    return [
      ...filteredEquipment.map(e => ({ category: 'Equipment', ...e })),
      ...filteredInstruments.map(i => ({ category: 'Instrument', ...i })),
      ...filteredLines.map(l => ({ category: 'Line', ...l }))
    ];
  }, [filteredEquipment, filteredInstruments, filteredLines]);
  
  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>PNID Dashboard</h1>
          <p className="document-id">Document: {rawData.documentId}</p>
          <div className="stats-bar">
            <div className="stat">
              <span className="stat-value">{filteredEquipment.length}</span>
              <span className="stat-label">Equipment</span>
            </div>
            <div className="stat">
              <span className="stat-value">{filteredInstruments.length}</span>
              <span className="stat-label">Instruments</span>
            </div>
            <div className="stat">
              <span className="stat-value">{filteredLines.length}</span>
              <span className="stat-label">Lines</span>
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
            type="pnid"
          />
          
          <ExportPanel 
            data={exportData}
            filename={`pnid_${rawData.documentId}`}
            dataType="PNID Data"
          />
        </div>
        
        <div className="main-content">
          <InsightsPanel insights={insights} title="PNID Insights" />
          
          <div className="charts-grid">
            <div className="chart-card">
              <h3>Equipment Distribution by Type</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={equipmentByType}>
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
              <h3>Instrument Distribution by Type</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={instrumentByType}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name.replace(/_/g, ' ')} (${(percent * 100).toFixed(0)}%)`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {instrumentByType.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ background: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                    formatter={(value, name) => [value, name.replace(/_/g, ' ')]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="chart-card">
              <h3>Line Size Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={lineSizeDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip contentStyle={{ background: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  <Bar dataKey="value" fill="#7c3aed" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            
            <div className="chart-card">
              <h3>Material Distribution (Lines)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={lineMaterialDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {lineMaterialDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="table-section">
            <h3>Equipment Details</h3>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Tag</th>
                    <th>Type</th>
                    <th>Name</th>
                    <th>Material</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEquipment.map((eq, index) => (
                    <tr key={index}>
                      <td className="tag-cell">{eq.tag}</td>
                      <td>{eq.type.replace(/_/g, ' ')}</td>
                      <td>{eq.name}</td>
                      <td><span className="material-badge">{eq.material}</span></td>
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

export default PNIDDashboard;
