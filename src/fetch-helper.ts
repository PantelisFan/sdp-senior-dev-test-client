import axios, { AxiosError } from 'axios';

export class FetchError extends Error {
  constructor(
    public readonly url: string,
    public readonly status: number | null,
    public readonly attempts: number,
    message: string,
  ) {
    super(message);
    this.name = 'FetchError';
  }
}

export async function fetch<T>(url: string): Promise<T> {

  //TODO: Make fetching resilient & robust


  const res = await axios.get<T>(url, { adapter: 'fetch' });
  return res.data;
}
