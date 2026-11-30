
// ==========================================
// KJAYWEARS - E-COMMERCE JAVASCRIPT
// ==========================================


// ==========================================
// 1. LOAD SAVED CART
// ==========================================

let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("kjayCart")) || [];
} catch (error) {
    cart = [];
}


// ==========================================
// 2. SELECT HTML ELEMENTS
// ==========================================

const cartDisplay = document.querySelector(".nav-icons a:last-child");
const cartButtons = document.querySelectorAll(".add-to-cart");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

const checkoutButton = document.getElementById("checkout-btn");
const checkoutForm = document.getElementById("checkout-form");
const customerForm = document.getElementById("customer-form");

const searchToggle = document.getElementById("search-toggle");
const searchContainer = document.getElementById("search-container");
const productSearch = document.getElementById("product-search");

const productCards = document.querySelectorAll(".product-card");

const productModal = document.getElementById("product-modal");
const modalImage = document.getElementById("modal-image");
const modalName = document.getElementById("modal-name");
const modalPrice = document.getElementById("modal-price");
const closeModal = document.querySelector(".close-modal");
const modalAddToCart = document.getElementById("modal-add-to-cart");


// ==========================================
// 3. ADD PRODUCT TO CART FUNCTION
// ==========================================

function addProductToCart(productName, productPrice) {

    const price = Number(productPrice.replace(/[^\d]/g, ""));

    const existingProduct = cart.find(
        product => product.name === productName
    );

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            name: productName,
            price: price,
            quantity: 1
        });

    }

    updateCart();

    alert(productName + " added to cart!");

}


// ==========================================
// 4. ADD PRODUCTS USING PRODUCT BUTTONS
// ==========================================

cartButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const productCard = button.closest(".product-card");

        const productName = productCard.querySelector("h3").textContent.trim();

        const productPrice = productCard.querySelector(".product-info p").textContent;

        addProductToCart(productName, productPrice);

    });

});


// ==========================================
// 5. UPDATE SHOPPING CART
// ==========================================

function updateCart() {

    localStorage.setItem("kjayCart", JSON.stringify(cart));

    let total = 0;
    let itemCount = 0;

    cart.forEach((product) => {

        total += product.price * product.quantity;
        itemCount += product.quantity;

    });

    cartDisplay.textContent = `Cart (${itemCount})`;

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is currently empty.</p>";

    } else {

        cartItems.innerHTML = cart.map((product, index) => `

            <div class="cart-item">

                <span>${product.name}</span>

                <span>₦${product.price.toLocaleString()}</span>

                <div class="quantity-controls">

                    <button type="button"
                        class="quantity-btn"
                        data-index="${index}"
                        data-action="decrease">−</button>

                    <span>${product.quantity}</span>

                    <button type="button"
                        class="quantity-btn"
                        data-index="${index}"
                        data-action="increase">+</button>

                </div>

                <button type="button"
                    class="remove-item"
                    data-index="${index}">Remove</button>

            </div>

        `).join("");

    }

    cartTotal.textContent = `Total: ₦${total.toLocaleString()}`;

}


// ==========================================
// 6. HANDLE CART QUANTITY AND REMOVE BUTTONS
// ==========================================

cartItems.addEventListener("click", (event) => {

    const button = event.target.closest("button");

    if (!button) return;

    const index = Number(button.dataset.index);

    if (!Number.isInteger(index) || !cart[index]) return;

    if (button.classList.contains("remove-item")) {

        cart.splice(index, 1);

    } else if (button.classList.contains("quantity-btn")) {

        if (button.dataset.action === "increase") {
            cart[index].quantity++;
        }

        if (button.dataset.action === "decrease") {

            cart[index].quantity--;

            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }

        }

    }

    updateCart();

});


// ==========================================
// 7. CHECKOUT BUTTON
// ==========================================

checkoutButton.addEventListener("click", () => {

    if (cart.length === 0) {

        alert("Your cart is empty. Please add products first.");

        return;

    }

    checkoutForm.style.display = "block";

    checkoutForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// ==========================================
// 8. CUSTOMER ORDER SUBMISSION
// ==========================================

customerForm.addEventListener("submit", (event) => {

    event.preventDefault();

    if (cart.length === 0) {

        alert("Your cart is empty.");

        checkoutForm.style.display = "none";

        return;

    }

    const customerName = document.getElementById("customer-name").value.trim();
    const customerEmail = document.getElementById("customer-email").value.trim();
    const customerPhone = document.getElementById("customer-phone").value.trim();
    const customerAddress = document.getElementById("customer-address").value.trim();

    const orderTotal = cart.reduce(
        (sum, product) => sum + product.price * product.quantity,
        0
    );

    alert(
        "Thank you, " + customerName + "!\n\n" +
        "Your KJAYWEARS order has been received.\n\n" +
        "Email: " + customerEmail + "\n" +
        "Phone: " + customerPhone + "\n" +
        "Delivery Address: " + customerAddress + "\n\n" +
        "Order Total: ₦" + orderTotal.toLocaleString()
    );

    cart = [];

    updateCart();

    customerForm.reset();

    checkoutForm.style.display = "none";

});


// ==========================================
// 9. DISPLAY SAVED CART
// ==========================================

updateCart();



 // ==========================================
 // 10. PRODUCT SEARCH FUNCTIONALITY
 // ==========================================

const featuredCollection = document.querySelector(".featured-collection");

let hasScrolledToResults = false;


// Open and close search box

searchToggle.addEventListener("click", (event) => {

    event.preventDefault();

    const isHidden = getComputedStyle(searchContainer).display === "none";

    if (isHidden) {

        searchContainer.style.display = "block";
        productSearch.focus();

    } else {

        searchContainer.style.display = "none";
        productSearch.value = "";

        hasScrolledToResults = false;

        productCards.forEach((card) => {
            card.hidden = false;
        });

    }

});


// Search products by name

productSearch.addEventListener("input", () => {

    const searchValue = productSearch.value.trim().toLowerCase();

    productCards.forEach((card) => {

        const productName = card.querySelector("h3").textContent.trim().toLowerCase();

        card.hidden = !productName.includes(searchValue);

    });

    // Automatically scroll to products on the first search

    if (searchValue && !hasScrolledToResults) {

        featuredCollection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        hasScrolledToResults = true;

    }

    // Reset when search is cleared

    if (!searchValue) {

        hasScrolledToResults = false;

    }

});



// ==========================================
// 11. PRODUCT DETAILS MODAL
// ==========================================

productCards.forEach((card) => {

    card.addEventListener("click", (event) => {

        if (event.target.closest(".add-to-cart")) {
            return;
        }

        const image = card.querySelector("img");
        const name = card.querySelector("h3");
        const price = card.querySelector(".product-info p");

        modalImage.src = image.src;
        modalImage.alt = name.textContent.trim();

        modalName.textContent = name.textContent.trim();

        modalPrice.textContent = price.textContent;

        productModal.style.display = "block";

    });

});


// ==========================================
// 12. ADD PRODUCT FROM MODAL TO CART
// ==========================================

modalAddToCart.addEventListener("click", () => {

    const productName = modalName.textContent.trim();

    const productPrice = modalPrice.textContent;

    addProductToCart(productName, productPrice);

    productModal.style.display = "none";

});


// ==========================================
// 13. CLOSE PRODUCT DETAILS MODAL
// ==========================================

closeModal.addEventListener("click", () => {

    productModal.style.display = "none";

});


// Close when clicking outside modal content

productModal.addEventListener("click", (event) => {

    if (event.target === productModal) {

        productModal.style.display = "none";

    }

});


// Close using Escape key

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        productModal.style.display = "none";

    }

});


// ==========================================
// END OF KJAYWEARS JAVASCRIPT
// ==========================================
