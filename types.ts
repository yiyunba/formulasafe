
export interface FormulaInfo {
  productName: string;
  batchNumber: string;
  productionDate: string;
  expiryDate: string;
  brand: string;
  specification: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface CheckResult {
  status: 'SAFE' | 'RECALLED' | 'WARNING' | 'UNKNOWN';
  summary: string;
  details: string;
  sources: GroundingSource[];
  structuredData?: RecallRecord;
}

export interface RecallRecord {
  brand: string;
  productName: string;
  productionDate: string;
  batchNumber: string;
  recallReason: string;
  effectiveDate: string;
  specification?: string;
  source?: string;
}
