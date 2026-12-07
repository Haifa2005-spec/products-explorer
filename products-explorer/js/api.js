// This file is responsible only for communicating with the API.
const BASE_URL = "https://dummyjson.com";

async function request(url) {
  let response;

  try {
    response = await fetch(url);
  } catch (error) {
    throw new Error("Network error. Check your internet connection and try again.");
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("The requested data was not found (404).");
    }
    if (response.status >= 500) {
      throw new Error(`The server is temporarily unavailable (${response.status}). Please try again later.`);
    }
    throw new Error(`Request failed with status ${response.status}.`);
  }

  try {
    return await response.json();
  } catch {
    throw new Error("The server returned an invalid response.");
  }
}

export async function getProducts() {
  const data = await request(`${BASE_URL}/products?limit=30`);
  return Array.isArray(data.products) ? data.products : [];
}

export async function getCategories() {
  return request(`${BASE_URL}/products/category-list`);
}
