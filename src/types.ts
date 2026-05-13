export interface Member {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface Team {
  id: number;
  name: string;
  memberIds: number[];
}

export interface Project {
  id: number;
  name: string;
  teamId: number;
  status: 'active' | 'completed' | 'planned';
}
