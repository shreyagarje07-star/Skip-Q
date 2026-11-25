export type CrowdStatus = 'empty' | 'moderate' | 'crowded';

export interface Canteen {
  id: string;
  name: string;
  status: CrowdStatus;
  waitTime: number; // minutes
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  emoji: string; // placeholder for image
  description?: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  counter: number;
  readyTime: string;
  status: 'pending' | 'paid' | 'ready';
}
