export type ReviewStatus = 'Requiere subsanación' | 'Rechazado' | 'En proceso' | 'Aprobado';

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  status: string;
  clientId: string;
  createdAt: string;
}

export interface FamilyResponse {
  status: string;
  data: {
    id: string;
    clientId: string;
    members: FamilyMember[];
  };
}

export interface DocumentSummary {
  id: string;
  type: string;
  status: string;
  confidence: number;
  issues: string[];
  createdAt: string;
  viewUrl: string;
}
