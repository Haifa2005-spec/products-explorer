# Products Explorer

A responsive product browsing app built for Week 2: JavaScript and APIs.

## Features
- Fetches products from the DummyJSON API.
- Displays product images, names, categories, prices and ratings.
- Opens a details dialog when a product is selected.
- Loading, empty and error states.
- Handles network errors, HTTP 404 and server 5xx responses.
- Search by product name and filter by category.
- Uses `async/await`, `try/catch`, and JavaScript ES modules.
- Fetching logic is separated into `js/api.js`; page logic is in `js/app.js`.

## Run locally
Because this project uses JavaScript modules, run it with a local web server (not by opening the HTML file directly).

### VS Code Live Server
1. Open this folder in Visual Studio Code.
2. Install the **Live Server** extension if needed.
3. Right-click `index.html`.
4. Choose **Open with Live Server**.

## API
- Products: https://dummyjson.com/products?limit=30
- Categories: https://dummyjson.com/products/category-list

## Publish with GitHub Pages
1. Create a GitHub repository named `products-explorer`.
2. Upload or push all project files, keeping `index.html` in the repository root.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for the Pages deployment and open the URL shown in the Pages section.

## Suggested feature branch and pull request
```bash
git checkout -b feature/products-api
git add .
git commit -m "Build products explorer with API integration"
git push -u origin feature/products-api
```
Then open GitHub and create a Pull Request from `feature/products-api` into `main`.
