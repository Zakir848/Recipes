import "server-only";

const API_URL = process.env.API_URL;

export class ApiError extends Error {
  constructor(public status: number) {
    super(`API request failted: ${status}`);
    this.name = "ApiError";
  }
}

export async function apiGet<T>(endpoint: string): Promise<T> {
  if (!API_URL) {
    throw new Error("API_URL is not configured");
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    cache: "force-cache",
    headers: {
      Accept: "application/json",
    },
  });
  console.log(response);

  if (!response.ok) {
    throw new ApiError(response.status);
  }

  return response.json() as Promise<T>;
}
