const BASE_URL = process.env.API_URL + "/api/innsaei/";

async function getData(path) {
  try {
    const response = await fetch(BASE_URL + path, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });

    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

async function getSection(path) {
  const data = await getData(path);
  const list = data?.results ?? data;

  return Array.isArray(list) ? (list[0] ?? null) : list;
}

export const getNavbarLogo = () => getSection("navbar-logo/");
