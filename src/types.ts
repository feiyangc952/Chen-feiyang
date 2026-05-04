export enum Screen {
  ENTRANCE = 'entrance',
  REGISTRATION = 'registration',
  SELECTION = 'selection',
  DASHBOARD = 'dashboard',
  ENDING = 'ending'
}

export interface UserIdentity {
  name: string;
  code: string;
  stats: {
    agility: number;
    perception: number;
    endurance: number;
  };
  icon: string;
}

export interface Habitat {
  id: string;
  name: string;
  description: string;
  status: 'limited' | 'restricted' | 'sensitive' | 'high-conflict' | 'extreme';
  color: string;
}
