// The ML API returns inconsistent data (mixed case, varying formats)
// These functions clean and standardize the data for visualization

/**
 * Normalizes material names to uppercase standard format
 */
export const normalizeMaterial = (material) => {
  if (!material) return "UNKNOWN";
  const cleanMaterial = material.toString().toUpperCase().trim();
  
  // Map common variations to standard codes
  const materialMap = {
    'CS': 'CS',
    'CARBON STEEL': 'CS',
    'CARBON_STEEL': 'CS',
    'SS304': 'SS304',
    'SS316': 'SS316',
    'SS316L': 'SS316L',
    'STAINLESS_STEEL': 'SS304',
    'STAINLESS STEEL': 'SS304',
    'AL': 'AL',
    'ALUMINUM': 'AL',
    'HASTELLOY': 'HASTELLOY',
    'REFRACTORY': 'REFRACTORY',
    'GRAPHITE': 'GRAPHITE',
    'PTFE': 'PTFE',
    'TEFLON': 'PTFE',
    'SPIRAL_WOUND': 'SPIRAL_WOUND',
    'MINERAL_WOOL': 'MINERAL_WOOL',
    'SS': 'SS304'
  };
  return materialMap[cleanMaterial] || cleanMaterial;
};

/**
 * Normalizes equipment/element types to lowercase with underscores
 * Handles mixed case and spaces
 */
export const normalizeType = (type) => {
  if (!type) return "unknown";
  
  return type.toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '_');
};

/**
 * Extracts numeric size from strings like "4in", "6 in", "3inch"
 */
export const extractSize = (sizeStr) => {
  if (!sizeStr) return null;
  
  const match = sizeStr.toString().match(/(\d+\.?\d*)/);
  return match ? parseFloat(match[1]) : null;
};

/**
 * Normalizes PNID data - cleans equipment, instruments, and lines
 */
export const normalizePNIDData = (rawData) => {
  const normalized = {
    ...rawData,
    equipments: rawData.equipments?.map(eq => ({
      ...eq,
      type: normalizeType(eq.type),
      material: normalizeMaterial(eq.material)
    })) || [],
    
    instruments: rawData.instruments?.map(inst => ({
      ...inst,
      type: normalizeType(inst.type)
    })) || [],
    
    lines: rawData.lines?.map(line => ({
      ...line,
      material: normalizeMaterial(line.material),
      sizeNumeric: extractSize(line.size)
    })) || []
  };
  
  return normalized;
};

/**
 * Normalizes Isometric data - cleans elements and materials
 */
export const normalizeIsometricData = (rawData) => {
  const normalized = {
    ...rawData,
    elements: rawData.elements?.map(elem => ({
      ...elem,
      type: normalizeType(elem.type),
      material: elem.material ? normalizeMaterial(elem.material) : null,
      diameterNumeric: extractSize(elem.diameter || elem.size)
    })) || []
  };
  
  return normalized;
};

/**
 * Aggregates data by a specific field (e.g., material, type)
 * Returns object with counts: { "CS": 5, "SS316": 3 }
 */
export const aggregateByField = (items, field) => {
  const counts = {};
  
  items.forEach(item => {
    const value = item[field];
    if (value) {
      counts[value] = (counts[value] || 0) + 1;
    }
  });
  
  return counts;
};

/**
 * Converts aggregated counts to array format for charting
 * Input: { "CS": 5, "SS316": 3 }
 * Output: [{ name: "CS", value: 5 }, { name: "SS316", value: 3 }]
 */
export const countsToChartData = (counts) => {
  return Object.entries(counts).map(([name, value]) => ({
    name,
    value
  })).sort((a, b) => b.value - a.value); // Sort by value descending
};

/**
 * Filters data based on criteria
 */
export const filterData = (items, filters) => {
  return items.filter(item => {
    return Object.entries(filters).every(([key, value]) => {
      if (!value || value === 'all') return true;
      return item[key] === value;
    });
  });
};

/**
 * Generates summary insights from PNID data
 */
export const generatePNIDInsights = (normalizedData) => {
  const insights = [];
  
  // Most common equipment type
  const equipmentCounts = aggregateByField(normalizedData.equipments, 'type');
  const topEquipment = Object.entries(equipmentCounts)
    .sort((a, b) => b[1] - a[1])[0];
  if (topEquipment) {
    insights.push({
      label: "Most Common Equipment",
      value: topEquipment[0].replace(/_/g, ' '),
      count: topEquipment[1]
    });
  }
  
  // Most common instrument type
  const instrumentCounts = aggregateByField(normalizedData.instruments, 'type');
  const topInstrument = Object.entries(instrumentCounts)
    .sort((a, b) => b[1] - a[1])[0];
  if (topInstrument) {
    insights.push({
      label: "Most Common Instrument",
      value: topInstrument[0].replace(/_/g, ' '),
      count: topInstrument[1]
    });
  }
  
  // Most common material
  const materialCounts = aggregateByField(normalizedData.equipments, 'material');
  const topMaterial = Object.entries(materialCounts)
    .sort((a, b) => b[1] - a[1])[0];
  if (topMaterial) {
    insights.push({
      label: "Most Common Material",
      value: topMaterial[0],
      count: topMaterial[1]
    });
  }
  
  // Largest line size
  const lineSizes = normalizedData.lines
    .map(l => l.sizeNumeric)
    .filter(s => s !== null);
  if (lineSizes.length > 0) {
    const maxSize = Math.max(...lineSizes);
    const maxLine = normalizedData.lines.find(l => l.sizeNumeric === maxSize);
    insights.push({
      label: "Largest Line Size",
      value: maxLine.size,
      detail: `Material: ${maxLine.material}`
    });
  }
  
  return insights;
};

/**
 * Generates summary insights from Isometric data
 */
export const generateIsometricInsights = (normalizedData) => {
  const insights = [];
  
  // Most common element type
  const elementCounts = aggregateByField(normalizedData.elements, 'type');
  const topElement = Object.entries(elementCounts)
    .sort((a, b) => b[1] - a[1])[0];
  if (topElement) {
    insights.push({
      label: "Most Common Element",
      value: topElement[0].replace(/_/g, ' '),
      count: topElement[1]
    });
  }
  
  // Most common material
  const materials = normalizedData.elements.filter(e => e.material);
  const materialCounts = aggregateByField(materials, 'material');
  const topMaterial = Object.entries(materialCounts)
    .sort((a, b) => b[1] - a[1])[0];
  if (topMaterial) {
    insights.push({
      label: "Primary Material",
      value: topMaterial[0],
      count: topMaterial[1]
    });
  }
  
  // Total pipe length
  const pipes = normalizedData.elements.filter(e => e.type === 'pipe');
  const totalLength = pipes.reduce((sum, p) => sum + (p.length || 0), 0);
  if (totalLength > 0) {
    insights.push({
      label: "Total Pipe Length",
      value: `${totalLength.toFixed(1)} ft`,
      count: pipes.length
    });
  }
  
  // Total welds
  const welds = normalizedData.elements.filter(e => e.type === 'weld');
  const totalWelds = welds.reduce((sum, w) => sum + (w.quantity || 1), 0);
  if (totalWelds > 0) {
    insights.push({
      label: "Total Welds",
      value: totalWelds,
      detail: `${welds.length} weld joints`
    });
  }
  
  return insights;
};

/**
 * Exports data to CSV format
 */
export const exportToCSV = (data, filename) => {
  if (!data || data.length === 0) {
    console.error('No data to export');
    return;
  }
  
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header];
        // Escape commas and quotes
        if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value;
      }).join(',')
    )
  ].join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/**
 * Exports data to JSON format
 */
export const exportToJSON = (data, filename) => {
  const jsonStr = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
