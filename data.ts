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

export const members: Member[] = [
  { id: 1, name: 'Ada Lovelace', email: 'ada@example.com', role: 'Engineer' },
  { id: 2, name: 'Alan Turing', email: 'alan@example.com', role: 'Engineer' },
  { id: 3, name: 'Grace Hopper', email: 'grace@example.com', role: 'Manager' },
  { id: 4, name: 'Linus Torvalds', email: 'linus@example.com', role: 'Engineer' },
  { id: 5, name: 'Margaret Hamilton', email: 'margaret@example.com', role: 'Lead' },
  { id: 6, name: 'Donald Knuth', email: 'donald@example.com', role: 'Engineer' },
  { id: 7, name: 'Barbara Liskov', email: 'barbara@example.com', role: 'Lead' },
  { id: 8, name: 'Tim Berners-Lee', email: 'tim@example.com', role: 'Manager' },
];

export const teams: Team[] = [
  { id: 1, name: 'Platform', memberIds: [1, 2, 4] },
  { id: 2, name: 'Infrastructure', memberIds: [3, 5] },
  { id: 3, name: 'Research', memberIds: [1, 5, 6, 7] },
  { id: 4, name: 'Web', memberIds: [8, 2, 4] },
];

export const projects: Project[] = [
  { id: 1, name: 'Apollo', teamId: 2, status: 'active' },
  { id: 2, name: 'Mercury', teamId: 1, status: 'completed' },
  { id: 3, name: 'Gemini', teamId: 3, status: 'active' },
  { id: 4, name: 'Voyager', teamId: 1, status: 'planned' },
  { id: 5, name: 'Artemis', teamId: 4, status: 'active' },
  { id: 6, name: 'Orion', teamId: 2, status: 'planned' },
  { id: 7, name: 'Titan', teamId: 3, status: 'completed' },
];
