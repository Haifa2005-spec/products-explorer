
import { getProducts } from "./api.js";

const productsContainer = document.getElementById("products");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const empty = document.getElementById("empty");
const details = document.getElementById("details");

// Display products
function displayProducts(products) {

    productsContainer.innerHTML = "";

    productsContainer.innerHTML = products.map(product => `
        <div class="bg-white rounded-lg shadow p-4 product-card">

            <img src="${product.thumbnail}"
                 alt="${product.title}"
                 class="w-full h-48 object-contain">

            <h3 class="text-xl font-bold mt-3">
                ${product.title}
            </h3>

            <p class="text-gray-600 mt-2">
                Price: $${product.price}
            </p>

            <p class="text-yellow-500 mt-2">
                Rating: ${product.rating}
            </p>

            <button
                class="bg-blue-600 text-white px-4 py-2 rounded mt-4 hover:bg-blue-800"
                data-id="${product.id}">
                View Details
            </button>

        </div>
    `).join("");

}

// Display product details
async function showProductDetails(id) {

    details.classList.remove("hidden");

    const product = allProducts.find(item => item.id === id);

    if (!product) return;

    details.innerHTML = `
        <h2 class="text-2xl font-bold mb-4">
            ${product.title}
        </h2>

        <img src="${product.thumbnail}"
             alt="${product.title}"
             class="w-48 h-48 object-contain">

        <p class="mt-3">
            ${product.description}
        </p>

        <p class="font-bold mt-3">
            Price: $${product.price}
        </p>

        <p class="mt-2">
            Category: ${product.category}
        </p>

        <p class="mt-2">
            Brand: ${product.brand || "Not available"}
        </p>
    `;

    details.scrollIntoView({ behavior: "smooth" });
}

// Store products
let allProducts = [];

// Load products
async function loadProducts() {

    loading.classList.remove("hidden");
    error.classList.add("hidden");
    empty.classList.add("hidden");

    productsContainer.innerHTML = "";
    details.classList.add("hidden");

    try {

        allProducts = await getProducts();

        if (allProducts.length === 0) {
            empty.classList.remove("hidden");
            return;
        }

        displayProducts(allProducts);

    } catch (err) {

        error.textContent =
            "Failed to load products: " + err.message;

        error.classList.remove("hidden");

    } finally {

        loading.classList.add("hidden");

    }
}

// Handle product button clicks
productsContainer.addEventListener("click", (event) => {

    const button = event.target.closest("button[data-id]");

    if (!button) return;

    const productId = Number(button.dataset.id);

    showProductDetails(productId);

});

// Start application
loadProducts();
