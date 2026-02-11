
export enum PetStatus {
  LOST = 'LOST',
  FOUND = 'FOUND',
  REUNITED = 'REUNITED'
}

export interface PetReport {
  id: string;
  name?: string;
  species: 'Dog' | 'Cat' | 'Bird' | 'Other';
  breed: string;
  colors: string[];
  markings?: string;
  location: string;
  distance?: string;
  timeAgo: string;
  status: PetStatus;
  imageUrl: string;
  ownerName: string;
  phone?: string;
}

export type AppView = 'home' | 'explore' | 'report' | 'profile' | 'detail';
