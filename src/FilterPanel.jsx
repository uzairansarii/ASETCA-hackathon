import React from 'react';
import { Filter } from 'lucide-react';

const FilterPanel = ({ 
  filters, 
  onFilterChange, 
  availableOptions,
  type // 'pnid' or 'isometric'
}) => {
  return (
    <div className="filter-panel">
      <div className="filter-header">
        <Filter size={18} />
        <h3>Filters</h3>
      </div>
      
      <div className="filter-controls">
        {type === 'pnid' && (
          <>
            <div className="filter-group">
              <label>Equipment Type</label>
              <select 
                value={filters.equipmentType || 'all'}
                onChange={(e) => onFilterChange('equipmentType', e.target.value)}
              >
                <option value="all">All Types</option>
                {availableOptions.equipmentTypes?.map(type => (
                  <option key={type} value={type}>
                    {type.replace(/_/g, ' ')}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="filter-group">
              <label>Instrument Type</label>
              <select 
                value={filters.instrumentType || 'all'}
                onChange={(e) => onFilterChange('instrumentType', e.target.value)}
              >
                <option value="all">All Types</option>
                {availableOptions.instrumentTypes?.map(type => (
                  <option key={type} value={type}>
                    {type.replace(/_/g, ' ')}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="filter-group">
              <label>Material</label>
              <select 
                value={filters.material || 'all'}
                onChange={(e) => onFilterChange('material', e.target.value)}
              >
                <option value="all">All Materials</option>
                {availableOptions.materials?.map(material => (
                  <option key={material} value={material}>
                    {material}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}
        
        {type === 'isometric' && (
          <>
            <div className="filter-group">
              <label>Element Type</label>
              <select 
                value={filters.elementType || 'all'}
                onChange={(e) => onFilterChange('elementType', e.target.value)}
              >
                <option value="all">All Types</option>
                {availableOptions.elementTypes?.map(type => (
                  <option key={type} value={type}>
                    {type.replace(/_/g, ' ')}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="filter-group">
              <label>Material</label>
              <select 
                value={filters.material || 'all'}
                onChange={(e) => onFilterChange('material', e.target.value)}
              >
                <option value="all">All Materials</option>
                {availableOptions.materials?.map(material => (
                  <option key={material} value={material}>
                    {material}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}
        
        <button 
          className="reset-btn"
          onClick={() => onFilterChange('reset')}
        >
          Reset Filters
        </button>
      </div>
    </div>
  );
};

export default FilterPanel;
