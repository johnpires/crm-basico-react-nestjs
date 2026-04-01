export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  position?: string;
  avatarUrl?: string;
  notes?: string;
  isActive: boolean;
  deals?: Deal[];
  activities?: Activity[];
  createdAt: string;
  updatedAt: string;
}

export interface Deal {
  id: string;
  title: string;
  value?: number;
  stage: DealStage;
  expectedCloseDate?: string;
  notes?: string;
  clientId: string;
  client?: Client;
  createdAt: string;
  updatedAt: string;
}

export type DealStage =
  | 'LEAD'
  | 'CONTATO'
  | 'PROPOSTA'
  | 'NEGOCIACAO'
  | 'FECHADO_GANHO'
  | 'FECHADO_PERDIDO';

export interface Activity {
  id: string;
  type: ActivityType;
  description: string;
  clientId: string;
  client?: Client;
  createdAt: string;
}

export type ActivityType = 'NOTE' | 'CALL' | 'EMAIL' | 'MEETING';

export interface DashboardStats {
  kpis: {
    totalClients: number;
    newClientsThisMonth: number;
    openDeals: number;
    revenueThisMonth: number;
    wonDealsThisMonth: number;
  };
  pipeline: Array<{
    stage: DealStage;
    count: number;
    deals: Deal[];
  }>;
  recentActivities: Activity[];
}
