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

function getProductList(path, productId) {
  return productId ? getList(path + "?product_id=" + productId) : [];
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
export const getBenefits = (productId) =>
  getProductList("products-benifit-content/", productId);
export const getProductHero = async (productId) =>
  (await getProductList("products-brand-hero/", productId))[0];
export const getStoreLogos = () => getList("find-us/");
export const getProductProcess = () => getSection("product-process/");
export const getFeatureHighlights = () => getList("feature-highlight-view/");
export const getRelatedHeading = () => getSection("related-product-heading/");
export const getFaqHeading = () => getSection("faq-heading/");
export const getFaqOptions = () => getList("faq-option/");
export const getFaqs = (productId) =>
  getList("faq-content/" + (productId ? "?product__id=" + productId : ""));
export const getBrandStoryHero = () => getSection("brand-story-hero/");
export const getSkincareStats = () => getSection("provide-skincare/");
export const getOurStory = () => getSection("our-story-section/");
export const getInnovatingSection = () => getSection("innovating-section/");
export const getNetworksHeading = () => getSection("networks-section/");
export const getNetworks = () => getList("networks-content/");
export const getContactPage = () => getSection("contact-page/");

export async function sendContactMessage(message) {
  try {
    const response = await fetch(BASE_URL + "contact-messages/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(message),
      signal: AbortSignal.timeout(10000),
    });

    return response.ok;
  } catch {
    return false;
  }
}
