export type PestType = 'Rats' | 'Insects' | 'Termites' | 'Disinfection' | 'Other';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  pestType: PestType;
  address: string;
  message: string;
  status: 'New' | 'Contacted' | 'Scheduled' | 'Completed';
  createdAt: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  iconName: string; // lucide icon name
  features: string[];
}

export interface PricingPackage {
  id: string;
  title: string;
  price: string;
  billing: string;
  description: string;
  features: string[];
  recommended: boolean;
  colorTheme: 'blue' | 'emerald' | 'amber';
}
