
// API URL
const API_URL = "https://dummyjson.com/products";

// Fetch Products from API
export async function getProducts() {

    // Send request to API
    const response = await fetch(API_URL);

    // Check HTTP errors (404, 500, etc.)
    if (!response.ok) {
        throw new Error(
            `HTTP Error: ${response.status}`
        );
    }

    // Convert response to JSON
    const data = await response.json();

    // Check if products exist
    if (!Array.isArray(data.products)) {
        throw new Error("Invalid products data");
    }

    // Return products
    return data.products;
}
