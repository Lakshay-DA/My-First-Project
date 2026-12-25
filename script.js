
// =================================
// LIGHT UP BEAUTY
// Meta Pixel + Shopping Cart
// =================================


// Product Information
const products = {
    cream: {
        id: "cream",
        name: "Daydream Rice Water Cream",
        price: 499,
        description: "A lightweight daily skincare cream enriched with rice water."
    },

    serum: {
        id: "serum",
        name: "Blaze Vitamin C Serum",
        price: 599,
        description: "A daily Vitamin C serum for a fresh-looking glow."
    }
};


// Shopping Cart
let cart = [];


// Open Product Details
function openProduct(productId) {

    const product = products[productId];

    if (!product) return;

    document.getElementById("product-details").innerHTML = `
        <h2>${product.name}</h2>
        <h3>₹${product.price}</h3>
        <p>${product.description}</p>

        <button class="add-btn"
            onclick="addToCart('${product.id}')">
            Add to Cart
        </button>
    `;

    document.getElementById("product-modal")
        .classList.remove("hidden");


    // Meta Pixel: ViewContent
    if (typeof fbq === "function") {
        fbq("track", "ViewContent", {
            content_name: product.name,
            content_type: "product",
            content_ids: [product.id],
            value: product.price,
            currency: "INR"
        });
    }

    console.log("ViewContent:", product.name);
}


// Close Product Details
function closeProduct() {

    document.getElementById("product-modal")
        .classList.add("hidden");

}


// Add Product to Cart
function addToCart(productId) {

    const product = products[productId];

    if (!product) return;

    cart.push(product);

    updateCart();


    // Meta Pixel: AddToCart
    if (typeof fbq === "function") {
        fbq("track", "AddToCart", {
            content_name: product.name,
            content_type: "product",
            content_ids: [product.id],
            value: product.price,
            currency: "INR"
        });
    }

    console.log("AddToCart:", product.name);

}


// Update Cart Display
function updateCart() {

    const cartItems = document.getElementById("cart-items");

    const cartCount = document.getElementById("cart-count");

    const cartTotal = document.getElementById("cart-total");

    const checkoutButton = document.getElementById("checkout-btn");


    // Update cart quantity
    cartCount.textContent = cart.length;


    // Calculate total price
    const total = cart.reduce((sum, item) => {
        return sum + item.price;
    }, 0);

    cartTotal.textContent = total;


    // Display cart products
    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is currently empty.</p>";

    } else {

        cartItems.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <p>${item.name} - ₹${item.price}</p>

                <button onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
        `).join("");

    }


    // Enable checkout when cart has products
    checkoutButton.disabled = cart.length === 0;

}


// Remove Product from Cart
function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();

}


// =================================
// CHECKOUT + PURCHASE TRACKING
// =================================


// Start Checkout
function startCheckout() {

    // Stop checkout if cart is empty
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Calculate order total
    const total = cart.reduce((sum, item) => {
        return sum + item.price;
    }, 0);

    // Display total in checkout form
    document.getElementById("checkout-total").textContent = total;

    // Show checkout section
    document.getElementById("checkout-section")
        .classList.remove("hidden");

    // Scroll to checkout form
    document.getElementById("checkout-section")
        .scrollIntoView({ behavior: "smooth" });

    // Meta Pixel: InitiateCheckout
    if (typeof fbq === "function") {

        fbq("track", "InitiateCheckout", {
            content_ids: cart.map(item => item.id),
            contents: cart.map(item => ({
                id: item.id,
                quantity: 1
            })),
            num_items: cart.length,
            value: total,
            currency: "INR"
        });

    }

    console.log("InitiateCheckout:", total);

}


// Complete Demo Order
function completeOrder(event) {

    // Stop normal form submission
    event.preventDefault();

    // Prevent an empty order
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Calculate final total
    const total = cart.reduce((sum, item) => {
        return sum + item.price;
    }, 0);

    // Generate demo order ID
    const orderID = "DEMO-" + Date.now();

    // Meta Pixel: Purchase
    if (typeof fbq === "function") {

        fbq("track", "Purchase", {
            content_ids: cart.map(item => item.id),
            contents: cart.map(item => ({
                id: item.id,
                quantity: 1
            })),
            num_items: cart.length,
            value: total,
            currency: "INR"
        });

    }

    console.log("Purchase Event Sent");
    console.log("Order ID:", orderID);
    console.log("Order Total:", total);

    // Show demo confirmation
    alert(
        "Demo Order Successful!\n\n" +
        "Order ID: " + orderID +
        "\nTotal: ₹" + total +
        "\n\nNo real payment was made."
    );

    // Reset cart
    cart = [];

    updateCart();

    // Reset checkout form
    document.getElementById("checkout-form").reset();

    // Hide checkout section
    document.getElementById("checkout-section")
        .classList.add("hidden");

    // Close product popup if open
    closeProduct();

}

