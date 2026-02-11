
import { PetReport, PetStatus } from './types';

export const MOCK_REPORTS: PetReport[] = [
  {
    id: '1',
    name: 'Buddy',
    species: 'Dog',
    breed: 'Beagle',
    colors: ['White', 'Brown', 'Black'],
    location: 'Brooklyn, NY',
    distance: '2 miles away',
    timeAgo: '2h ago',
    status: PetStatus.LOST,
    imageUrl: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=400',
    ownerName: 'Alex Johnson'
  },
  {
    id: '2',
    name: 'Milo?',
    species: 'Cat',
    breed: 'Tabby',
    colors: ['Grey', 'White'],
    location: 'Williamsburg, NY',
    distance: '0.5 miles away',
    timeAgo: '5h ago',
    status: PetStatus.FOUND,
    imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=400',
    ownerName: 'Jane Doe'
  },
  {
    id: '3',
    name: 'Luna',
    species: 'Dog',
    breed: 'French Bulldog',
    colors: ['Black'],
    location: 'Queens, NY',
    distance: '1.2 miles away',
    timeAgo: '1d ago',
    status: PetStatus.LOST,
    imageUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=400',
    ownerName: 'Sam Smith'
  },
  {
    id: '4',
    name: 'Cooper',
    species: 'Dog',
    breed: 'Golden Retriever',
    colors: ['Golden'],
    location: 'Central Park, NY',
    distance: '1.2 miles away',
    timeAgo: '2h ago',
    status: PetStatus.LOST,
    imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=400',
    ownerName: 'Alex Johnson'
  }
];

export const MY_REPORTS: PetReport[] = [
  {
    id: '4',
    name: 'Max',
    species: 'Dog',
    breed: 'Golden Retriever',
    colors: ['Golden'],
    location: 'Central Park, NY',
    timeAgo: 'Active',
    status: PetStatus.LOST,
    imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=400',
    ownerName: 'Alex Johnson'
  },
  {
    id: '5',
    name: 'Luna',
    species: 'Cat',
    breed: 'Tabby Cat',
    colors: ['Grey'],
    location: 'Central Park, NY',
    timeAgo: 'Resolved 2 days ago',
    status: PetStatus.REUNITED,
    imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=400',
    ownerName: 'Alex Johnson'
  }
];
