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

async function getList(path) {
  const data = await getData(path);

  return [].concat(data?.results ?? data ?? []);
}

async function getSection(path) {
  const [section = null] = await getList(path);

  return section;
}

export function withDefaults(data, defaults) {
  return Object.fromEntries(
    Object.entries(defaults).map(([key, value]) => [key, data?.[key] || value]),
  );
}

export const getNavbarLogo = () => getSection("navbar-logo/");
export const getNavbarMenu = () => getList("navbar/");
export const getHero = () => getSection("hero/");

export const getBrandIntroduction = () =>
  getSection("natural-elevate-section/");
export const getHomeProducts = () => getList("home-product-section/");
export const getSkinConcernHeading = () => getSection("skin-concern-section/");
export const getSkinConcernItems = () => getList("skin-concern-item/");
export const getGlowStory = () => getSection("glory-section/");
export const getTestimonials = () => getList("text-testimonial-section/");
export const getCategories = () => getList("categories/");
export const getSkinTypes = () => getList("skin-type/");
export const getIngredients = () => getList("ingredients/");
export const getPromoImage = () => getSection("product-page-promo-image/");
export const getBenefitHeading = () => getSection("products-benifit-heading/");
