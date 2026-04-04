
export const API_URL = "https://csa-2526-ig-api-socialmediadashboard-fxe9fmd0bqb8g7hc.westus3-01.azurewebsites.net/api/";

export async function get<T>(str: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}/${str}`);

    if (!res.ok) {
      throw new Error(`Bad response status: ${res.status} ${res.statusText}`);
    }

    return res.json(); // * fallible
  }
  catch (err) {
    console.error(err);

    return null;
  }
}
