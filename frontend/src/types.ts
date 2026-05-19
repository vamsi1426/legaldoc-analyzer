import { Timestamp } from "firebase/firestore";

export interface DocumentData {
  id?: string;
  fileName: string;
  docType: string;
  analysisMode: string;
  abstractiveSummary?: string;
  extractiveSummary?: string[];
  keyClauses?: {
    type: string;
    text: string;
    risk: 'High' | 'Medium' | 'Low';
    explanation?: string;
  }[];
  entities?: Record<string, string[]>;
  riskScore?: number;
  riskLevel?: 'High' | 'Medium' | 'Low';
  riskAlerts?: {
    title: string;
    reason: string;
    severity: string;
  }[];
  complianceChecklist?: {
    item: string;
    status: 'Yes' | 'No';
  }[];
  createdAt?: Timestamp;
}
