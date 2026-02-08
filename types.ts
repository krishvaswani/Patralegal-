import { LucideIcon } from 'lucide-react';

export interface PracticeAreaItem {
  name: string;
}

export interface PracticeGroup {
  id: string;
  title: string;
  icon: LucideIcon;
  description: string;
  services: string[];
}

export interface OfficeLocation {
  id: string;
  name: string;
  address: string[];
  city: string;
  state: string;
  pin: string;
  type: 'Central' | 'Branch' | 'Corporate';
}

export interface ContactInfo {
  emails: string[];
  phones: string[];
}