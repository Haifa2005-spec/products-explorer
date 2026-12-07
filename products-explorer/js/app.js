// This file controls the page: loading, rendering, filtering and product details.
import { getProducts, getCategories } from "./api.js";

const productGrid = document.querySelector("#productGrid");
const statusBox = document.querySelector("#status");
const resultsCount = document.querySelector("#resultsCount");
const searchInput = document.querySelector("#searchInput");
const categorySelect = document.querySelector("#categorySelect");
const retryButton = document.querySelector("#retryButton");
const dialog = document.querySelector("#productDialog");
const productDetails = document.querySelector("#productDetails");
const closeDialog = document.querySelector("#closeDialog");

let allProducts = [];

function showStatus(message, type = "loading") {
  statusBox.hidden = false;
  statusBox.className = `status ${type}`;
  statusBox.replaceChildren();

  if (type === "loading") {
    const loader = document.createElement("span");
    loader.className = "loader";
    loader.setAttribute("aria-hidden", "true");
    statusBox.append(loader);
  }

  const paragraph = document.createElement("p");
  paragraph.textContent = message;
  statusBox.append(paragraph);
}

function hideStatus() {
  statusBox.hidden = true;
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `View details for ${product.title}`);

  const image = document.createElement("img");
  image.className = "product-image";
  image.src = product.thumbnail;
  image.alt = product.title;
  image.loading = "lazy";

  const content = document.createElement("div");
  content.className = "card-content";

  const category = document.createElement("span");
  category.className = "category";
  category.textContent = product.category;

  const title = document.createElement("h2");
  title.textContent = product.title;

  const bottom = document.createElement("div");
  bottom.className = "card-bottom";

  const price = document.createElement("span");
  price.className = "price";
  price.textContent = `$${product.price.toFixed(2)}`;

  const rating = document.createElement("span");
  rating.className = "rating";
  rating.textContent = `★ ${product.rating}`;

  bottom.append(price, rating);
  content.append(category, title, bottom);
  card.append(image, content);

  const open = () => showProductDetails(product);
  card.addEventListener("click", open);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  });

  return card;
}

function renderProducts(products) {
  productGrid.replaceChildren();

  if (products.length === 0) {
    showStatus("No products found. Try another search or category.", "empty");
    resultsCount.textContent = "0 products";
    return;
  }

  hideStatus();
  resultsCount.textContent = `${products.length} product${products.length === 1 ? "" : "s"} found`;
  const cards = products.map(createProductCard);
  productGrid.append(...cards);
}

function applyFilters() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedCategory = categorySelect.value;

  const filtered = allProducts.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm);
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  renderProducts(filtered);
}

async function loadCategories() {
  try {
    const categories = await getCategories();
    for (const category of categories) {
      const option = document.createElement("option");
      option.value = category;
      option.textContent = category.replaceAll("-", " ");
      categorySelect.append(option);
    }
  } catch (error) {
    // Products can still be viewed if the category endpoint is unavailable.
    console.warn("Could not load categories:", error.message);
  }
}

async function loadProducts() {
  showStatus("Loading products, please wait...", "loading");
  retryButton.hidden = true;
  productGrid.replaceChildren();
  resultsCount.textContent = "Loading products...";

  try {
    allProducts = await getProducts();
    if (allProducts.length === 0) {
      showStatus("The API returned an empty product list.", "empty");
      resultsCount.textContent = "0 products";
      return;
    }
    applyFilters();
  } catch (error) {
    showStatus(error.message, "error");
    resultsCount.textContent = "Products could not be loaded";
    retryButton.hidden = false;
  }
}

function showProductDetails(product) {
  productDetails.replaceChildren();

  const layout = document.createElement("div");
  layout.className = "detail-layout";

  const image = document.createElement("img");
  image.className = "detail-image";
  image.src = product.images?.[0] || product.thumbnail;
  image.alt = product.title;

  const copy = document.createElement("div");
  copy.className = "detail-copy";

  const category = document.createElement("span");
  category.className = "category";
  category.textContent = product.category;

  const title = document.createElement("h2");
  title.textContent = product.title;

  const description = document.createElement("p");
  description.textContent = product.description;

  const price = document.createElement("div");
  price.className = "detail-price";
  price.textContent = `$${product.price.toFixed(2)}`;

  const rating = document.createElement("p");
  rating.textContent = `Rating: ${product.rating} / 5`;

  const stock = document.createElement("p");
  stock.textContent = `Available stock: ${product.stock}`;

  copy.append(category, title, description, price, rating, stock);
  layout.append(image, copy);
  productDetails.append(layout);
  dialog.showModal();
}

searchInput.addEventListener("input", applyFilters);
categorySelect.addEventListener("change", applyFilters);
retryButton.addEventListener("click", loadProducts);
closeDialog.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

async function init() {
  await Promise.all([loadCategories(), loadProducts()]);
}

init();
