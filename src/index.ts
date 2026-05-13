import { ApiClient } from './client';

export { ApiClient } from './client';
export { fetchWithRetry, FetchError, RetryOptions } from './fetch-helper';
export type { Member, Team, Project } from './types';

async function main() {
  const client = new ApiClient('http://localhost:3000');

  const [members, teams, projects] = await Promise.all([
    client.getMembers(),
    client.getTeams(),
    client.getProjects(),
  ]);

  console.log('Members:', members);
  console.log('Teams:', teams);
  console.log('Projects:', projects);
}

main().catch(console.error);
