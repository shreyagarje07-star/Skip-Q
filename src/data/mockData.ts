import { Canteen, MenuItem } from '../types';

export const canteens: Canteen[] = [
  {
    id: '1',
    name: 'Main Canteen',
    status: 'moderate',
    waitTime: 8,
  },
  {
    id: '2',
    name: 'Juice Center',
    status: 'empty',
    waitTime: 2,
  },
];

export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Samosa',
    price: 15,
    emoji: '🥟',
    description: 'Crispy potato filled',
  },
  {
    id: '2',
    name: 'Veg Puff',
    price: 20,
    emoji: '🥐',
    description: 'Flaky vegetable pastry',
  },
  {
    id: '3',
    name: 'Cold Coffee',
    price: 40,
    emoji: '☕',
    description: 'Chilled & creamy',
  },
  {
    id: '4',
    name: 'Sandwich',
    price: 30,
    emoji: '🥪',
    description: 'Fresh veg sandwich',
  },
];

export const statusConfig = {
  empty: {
    label: 'Empty',
    color: '#22C55E', // green
    bg: '#DCFCE7',
  },
  moderate: {
    label: 'Moderate',
    color: '#EAB308', // yellow
    bg: '#FEF9C3',
  },
  crowded: {
    label: 'Crowded',
    color: '#EF4444', // red
    bg: '#FEE2E2',
  },
};
