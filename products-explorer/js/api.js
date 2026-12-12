
const API_URL = "https://dummyjson.com/products";

export async function getProducts() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error(
            `HTTP Error: ${response.status}`
        );
    }

    const data = await response.json();

    return data.products;
}
