
export const API_URL = "https://a.bc";

async function get<T>(str: string): Promise<T | null> {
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
