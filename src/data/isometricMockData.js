// Mock data representing ML API output for Isometric drawings
// In production, this would come from: POST /isometric:process endpoint
// The API returns element-level material takeoff data

export const isometricMockData = {
  documentId: "ISO-14-001-A",
  processedAt: "2025-01-16T09:15:00Z",
  documentType: "isometric",
  lineNumber: "Line-101",
  
  // Individual elements detected in the isometric
  elements: [
    { id: "elem_001", type: "pipe", length: 12.5, unit: "ft", diameter: "4in", material: "CS", schedule: "40" },
    { id: "elem_002", type: "Pipe", length: 8.3, unit: "ft", diameter: "4in", material: "cs", schedule: "40" },
    { id: "elem_003", type: "elbow", angle: 90, diameter: "4in", material: "CS", rating: "150#" },
    { id: "elem_004", type: "Elbow", angle: 90, diameter: "4in", material: "CS", rating: "150#" },
    { id: "elem_005", type: "elbow", angle: 45, diameter: "4in", material: "cs", rating: "150#" },
    { id: "elem_006", type: "tee", diameter: "4in", material: "CS", rating: "150#" },
    { id: "elem_007", type: "reducer", size1: "4in", size2: "3in", material: "CS", rating: "150#" },
    { id: "elem_008", type: "pipe", length: 6.7, unit: "ft", diameter: "3in", material: "CS", schedule: "40" },
    { id: "elem_009", type: "flange", diameter: "4in", material: "CS", rating: "150#", type: "WN" },
    { id: "elem_010", type: "Flange", diameter: "4in", material: "cs", rating: "150#", type: "SO" },
    { id: "elem_011", type: "valve", size: "4in", material: "CS", type: "gate", rating: "150#" },
    { id: "elem_012", type: "Valve", size: "3in", material: "CS", type: "ball", rating: "150#" },
    { id: "elem_013", type: "weld", type: "butt", quantity: 8, inspection: "RT" },
    { id: "elem_014", type: "Weld", type: "socket", quantity: 4, inspection: "VT" },
    { id: "elem_015", type: "bolt", size: "3/4in", quantity: 32, material: "CS" },
    { id: "elem_016", type: "gasket", size: "4in", quantity: 2, material: "graphite" },
    { id: "elem_017", type: "pipe", length: 15.2, unit: "ft", diameter: "4in", material: "CS", schedule: "40" },
    { id: "elem_018", type: "support", type: "shoe", quantity: 3, material: "CS" },
    { id: "elem_019", type: "insulation", length: 42.7, unit: "ft", thickness: "2in", material: "mineral_wool" }
  ],
  
  // Summary quantities (as extracted by ML)
  summary: {
    totalPipeLength: 42.7,
    totalWelds: 12,
    totalFlanges: 2,
    totalValves: 2,
    totalFittings: 6
  },
  
  metadata: {
    totalElements: 19,
    processingTimeMs: 3421,
    confidence: 0.89,
    linePressureClass: "150#",
    lineSize: "4in"
  }
};

// Second isometric for a different line
export const isometricMockData2 = {
  documentId: "ISO-14-002-B",
  processedAt: "2025-01-18T11:45:00Z",
  documentType: "isometric",
  lineNumber: "Line-105",
  
  elements: [
    { id: "elem_101", type: "pipe", length: 20.0, unit: "ft", diameter: "3in", material: "SS316", schedule: "40S" },
    { id: "elem_102", type: "Pipe", length: 10.5, unit: "ft", diameter: "3in", material: "ss316", schedule: "40S" },
    { id: "elem_103", type: "elbow", angle: 90, diameter: "3in", material: "SS316", rating: "300#" },
    { id: "elem_104", type: "Elbow", angle: 90, diameter: "3in", material: "SS316", rating: "300#" },
    { id: "elem_105", type: "elbow", angle: 90, diameter: "3in", material: "ss316", rating: "300#" },
    { id: "elem_106", type: "tee", diameter: "3in", material: "SS316", rating: "300#" },
    { id: "elem_107", type: "flange", diameter: "3in", material: "SS316", rating: "300#", type: "WN" },
    { id: "elem_108", type: "Flange", diameter: "3in", material: "SS316", rating: "300#", type: "WN" },
    { id: "elem_109", type: "valve", size: "3in", material: "ss316", type: "check", rating: "300#" },
    { id: "elem_110", type: "weld", type: "butt", quantity: 6, inspection: "RT" },
    { id: "elem_111", type: "Weld", type: "butt", quantity: 2, inspection: "PT" },
    { id: "elem_112", type: "bolt", size: "5/8in", quantity: 24, material: "SS" },
    { id: "elem_113", type: "gasket", size: "3in", quantity: 2, material: "PTFE" },
    { id: "elem_114", type: "support", type: "spring_hanger", quantity: 2, material: "CS" }
  ],
  
  summary: {
    totalPipeLength: 30.5,
    totalWelds: 8,
    totalFlanges: 2,
    totalValves: 1,
    totalFittings: 4
  },
  
  metadata: {
    totalElements: 14,
    processingTimeMs: 2891,
    confidence: 0.92,
    linePressureClass: "300#",
    lineSize: "3in"
  }
};

// Third isometric for variety
export const isometricMockData3 = {
  documentId: "ISO-14-003-A",
  processedAt: "2025-01-22T16:20:00Z",
  documentType: "isometric",
  lineNumber: "Line-107",
  
  elements: [
    { id: "elem_201", type: "pipe", length: 25.0, unit: "ft", diameter: "6in", material: "CS", schedule: "40" },
    { id: "elem_202", type: "Pipe", length: 18.5, unit: "ft", diameter: "6in", material: "cs", schedule: "40" },
    { id: "elem_203", type: "pipe", length: 12.0, unit: "ft", diameter: "6in", material: "CS", schedule: "40" },
    { id: "elem_204", type: "elbow", angle: 90, diameter: "6in", material: "CS", rating: "150#" },
    { id: "elem_205", type: "Elbow", angle: 90, diameter: "6in", material: "cs", rating: "150#" },
    { id: "elem_206", type: "tee", diameter: "6in", material: "CS", rating: "150#" },
    { id: "elem_207", type: "Tee", diameter: "6in", material: "CS", rating: "150#" },
    { id: "elem_208", type: "reducer", size1: "6in", size2: "4in", material: "cs", rating: "150#" },
    { id: "elem_209", type: "flange", diameter: "6in", material: "CS", rating: "150#", type: "WN" },
    { id: "elem_210", type: "Flange", diameter: "6in", material: "CS", rating: "150#", type: "WN" },
    { id: "elem_211", type: "flange", diameter: "4in", material: "cs", rating: "150#", type: "SO" },
    { id: "elem_212", type: "valve", size: "6in", material: "CS", type: "gate", rating: "150#" },
    { id: "elem_213", type: "Valve", size: "6in", material: "CS", type: "butterfly", rating: "150#" },
    { id: "elem_214", type: "weld", type: "butt", quantity: 10, inspection: "RT" },
    { id: "elem_215", type: "Weld", type: "socket", quantity: 3, inspection: "VT" },
    { id: "elem_216", type: "bolt", size: "7/8in", quantity: 48, material: "CS" },
    { id: "elem_217", type: "gasket", size: "6in", quantity: 3, material: "spiral_wound" },
    { id: "elem_218", type: "support", type: "shoe", quantity: 4, material: "CS" },
    { id: "elem_219", type: "Support", type: "clamp", quantity: 2, material: "cs" }
  ],
  
  summary: {
    totalPipeLength: 55.5,
    totalWelds: 13,
    totalFlanges: 3,
    totalValves: 2,
    totalFittings: 5
  },
  
  metadata: {
    totalElements: 19,
    processingTimeMs: 4127,
    confidence: 0.87,
    linePressureClass: "150#",
    lineSize: "6in"
  }
};
