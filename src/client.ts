import { fetch } from './fetch-helper';
import type { Member, Project, Team } from './types';

export class ApiClient {
  constructor(
    private readonly baseUrl: string,
  ) {
    if (!baseUrl) throw new Error('baseUrl is required');
  }

  getMembers(): Promise<Member[]> {
    return fetch<Member[]>(`${this.baseUrl}/members`);
  }

  getTeams(): Promise<Team[]> {
    return fetch<Team[]>(`${this.baseUrl}/teams`);
  }

  getProjects(): Promise<Project[]> {
    return fetch<Project[]>(`${this.baseUrl}/projects`);
  }
}
