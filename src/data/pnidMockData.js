// Mock data representing ML API output for PNID (Piping and Instrumentation Diagram)
// In production, this would come from: POST /pnid:process endpoint
// The API returns somewhat messy/inconsistent data that requires normalization

export const pnidMockData = {
  documentId: "PNID-001-Rev-C",
  processedAt: "2025-01-15T10:30:00Z",
  documentType: "pnid",
  
  // Equipment extracted from the drawing
  equipments: [
    { id: "E-101", type: "heat exchanger", name: "Shell & Tube HX", material: "CS", tag: "E-101" },
    { id: "E-102", type: "Heat Exchanger", name: "Plate HX", material: "SS316", tag: "E-102" },
    { id: "P-101A", type: "pump", name: "Centrifugal Pump A", material: "CS", tag: "P-101A" },
    { id: "P-101B", type: "Pump", name: "Centrifugal Pump B", material: "CS", tag: "P-101B" },
    { id: "V-101", type: "vessel", name: "Flash Drum", material: "CS", tag: "V-101" },
    { id: "V-102", type: "Vessel", name: "Separator", material: "SS304", tag: "V-102" },
    { id: "T-101", type: "tank", name: "Storage Tank", material: "CS", tag: "T-101" },
    { id: "C-101", type: "compressor", name: "Reciprocating Compressor", material: "CS", tag: "C-101" },
    { id: "E-103", type: "heat_exchanger", name: "Air Cooler", material: "AL", tag: "E-103" },
    { id: "F-101", type: "furnace", name: "Process Heater", material: "refractory", tag: "F-101" }
  ],
  
  // Instruments detected in the diagram
  instruments: [
    { id: "PI-101", type: "pressure indicator", location: "Line-101", range: "0-100 psig" },
    { id: "TI-101", type: "Temperature Indicator", location: "V-101", range: "0-200°C" },
    { id: "FI-101", type: "flow_indicator", location: "Line-102", range: "0-500 GPM" },
    { id: "LI-101", type: "level indicator", location: "V-101", range: "0-100%" },
    { id: "PIC-101", type: "pressure_indicator_controller", location: "Line-103", range: "0-150 psig" },
    { id: "TIC-101", type: "Temperature Indicator Controller", location: "E-101", range: "0-300°C" },
    { id: "FIC-101", type: "Flow Indicator Controller", location: "Line-105", range: "0-1000 GPM" },
    { id: "LIC-101", type: "level_indicator_controller", location: "T-101", range: "0-100%" },
    { id: "PI-102", type: "Pressure Indicator", location: "Line-104", range: "0-50 psig" },
    { id: "TI-102", type: "temperature indicator", location: "E-102", range: "0-150°C" },
    { id: "AI-101", type: "analytical_indicator", location: "Line-106", range: "0-100 ppm" },
    { id: "PSV-101", type: "pressure_safety_valve", location: "V-101", setpoint: "110 psig" },
    { id: "PSV-102", type: "Pressure Safety Valve", location: "V-102", setpoint: "85 psig" }
  ],
  
  // Piping lines with attributes
  lines: [
    { id: "Line-101", from: "P-101A", to: "E-101", size: "4in", material: "CS", spec: "150#" },
    { id: "Line-102", from: "E-101", to: "V-101", size: "4in", material: "cs", spec: "150#" },
    { id: "Line-103", from: "V-101", to: "P-101A", size: "6in", material: "CS", spec: "150#" },
    { id: "Line-104", from: "T-101", to: "P-101A", size: "8in", material: "CS", spec: "150#" },
    { id: "Line-105", from: "P-101B", to: "E-102", size: "3in", material: "SS316", spec: "300#" },
    { id: "Line-106", from: "E-102", to: "V-102", size: "3in", material: "ss316", spec: "300#" },
    { id: "Line-107", from: "V-102", to: "C-101", size: "6in", material: "CS", spec: "150#" },
    { id: "Line-108", from: "C-101", to: "E-103", size: "4in", material: "CS", spec: "300#" },
    { id: "Line-109", from: "V-101", to: "V-102", size: "2in", material: "SS304", spec: "150#" },
    { id: "Line-110", from: "E-103", to: "F-101", size: "10in", material: "CS", spec: "150#" },
    { id: "Line-111", from: "F-101", to: "V-101", size: "8in", material: "cs", spec: "300#" },
    { id: "Line-112", from: "V-102", to: "T-101", size: "2in", material: "SS316", spec: "150#" }
  ],
  
  metadata: {
    totalEquipment: 10,
    totalInstruments: 13,
    totalLines: 12,
    processingTimeMs: 2347,
    confidence: 0.94
  }
};

// Second PNID document for variety
export const pnidMockData2 = {
  documentId: "PNID-002-Rev-A",
  processedAt: "2025-01-20T14:22:00Z",
  documentType: "pnid",
  
  equipments: [
    { id: "R-201", type: "reactor", name: "CSTR Reactor", material: "SS316L", tag: "R-201" },
    { id: "P-201A", type: "pump", name: "Feed Pump A", material: "hastelloy", tag: "P-201A" },
    { id: "P-201B", type: "Pump", name: "Feed Pump B", material: "Hastelloy", tag: "P-201B" },
    { id: "E-201", type: "heat_exchanger", name: "Condenser", material: "SS316", tag: "E-201" },
    { id: "V-201", type: "vessel", name: "Reflux Drum", material: "CS", tag: "V-201" }
  ],
  
  instruments: [
    { id: "TIC-201", type: "temperature_indicator_controller", location: "R-201", range: "0-400°C" },
    { id: "PIC-201", type: "Pressure Indicator Controller", location: "R-201", range: "0-200 psig" },
    { id: "FIC-201", type: "flow indicator controller", location: "Line-201", range: "0-300 GPM" },
    { id: "LIC-201", type: "Level Indicator Controller", location: "V-201", range: "0-100%" },
    { id: "AI-201", type: "analytical indicator", location: "Line-202", range: "0-500 ppm" }
  ],
  
  lines: [
    { id: "Line-201", from: "P-201A", to: "R-201", size: "3in", material: "Hastelloy", spec: "300#" },
    { id: "Line-202", from: "R-201", to: "E-201", size: "4in", material: "SS316", spec: "150#" },
    { id: "Line-203", from: "E-201", to: "V-201", size: "4in", material: "CS", spec: "150#" },
    { id: "Line-204", from: "V-201", to: "R-201", size: "2in", material: "ss316", spec: "300#" }
  ],
  
  metadata: {
    totalEquipment: 5,
    totalInstruments: 5,
    totalLines: 4,
    processingTimeMs: 1823,
    confidence: 0.91
  }
};
