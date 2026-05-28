export interface MenuItem {
  id: string;
  name: string;
  category: 'tea_sweets' | 'afternoon_sets' | 'meals' | 'hookah' | 'games';
  price: number;
  description: string;
  image?: string;
  tags?: string[];
  isPopular?: boolean;
}

export interface Booking {
  id: string;
  guestName: string;
  phone: string;
  date: string;
  time: string;
  guestsCount: number;
  hall: 'vintage_room' | 'open_terrace' | 'vip_shamakhi' | 'oriental_salon';
  customNotes?: string;
  status: 'pending' | 'confirmed';
}

export interface OracleMessage {
  id: string;
  sender: 'user' | 'ami';
  text: string;
  timestamp: Date;
}
