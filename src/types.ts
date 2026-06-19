export interface SolarPackage {
  capacity: string; // "3KW" or "5KW" etc
  suitableFor: string[];
  estimatedSavings: string;
  generationPerDay: string; // e.g. "12-15 Units"
  requiredArea: string; // e.g. "300 Sq Ft"
  approxCost: string; // e.g. "₹1,60,000"
  subsidyAmount: string; // e.g. "₹78,000"
  netInvestment: string; // e.g. "₹82,000"
}

export interface Review {
  name: string;
  location: string;
  rating: number;
  review: string;
  date?: string;
}

export interface ServiceArea {
  name: string;
  district: string;
  distanceInfo?: string;
}

export interface CalcInput {
  monthlyBill: number;
  roofArea: number;
  connectionType: '1-phase' | '3-phase';
}

export interface CalcResult {
  recommendedCapacity: number; // in KW
  totalCostPrice: number;
  subsidyAssistance: number;
  netCostPrice: number;
  monthlyGeneration: number; // units (kWh)
  monthlySavings: number; // in Rs
  yearlySavings: number; // in Rs
  paybackYears: number;
  co2SavedYearly: number; // tons
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface ConsultationRequest {
  id?: string;
  name: string;
  phone: string;
  location: string;
  billAmount: number;
  roofArea: number;
  recommendedKw: number;
  status: 'pending' | 'contacted';
  createdAt: string;
}
