const search=()=>{
    const searchbox=document.getElementById("search-input").value.toUpperCase();
    const storeitems=document.getElementById("row");
    const product=document.querySelectorAll(".col-4");
    const pname=storeitems.getElementsByTagName("h3");

    for (var i=0; i<pname.length; i++){
        let match = product[i].getElementsByTagName('h3')[0];
        if(match){
            let textvalue=match.textContent || match.innerHTML;
            if(textvalue.toUpperCase().indexOf(searchbox)>-1){
                product[i].style.display="";
            }else{
                product[i].style.display="none";
            }
        }
    }
}
function filterByCategory() {
  const filter = document.getElementById("category-filter").value;
  const products = document.querySelectorAll(".col-4");

  products.forEach(product => {
    const category = product.getAttribute("data-category");

    if (filter === "all" || category === filter) {
      product.style.display = "";
    } else {
      product.style.display = "none";
    }
  });
}

function filterBySex(){
    const filt = document.getElementById("sex-filter").value;
    const products = document.querySelectorAll(".col-4");
    products.forEach(product =>{
        const sex = product.getAttribute("data-sex");
        if (filt === "all" || sex === filt){
            product.style.display = "";
        }else{
            product.style.display = "none";
        }
    })
}

function filterByPrice(){
    const fil = document.getElementById("price-filter").value;
    const products = document.querySelectorAll(".col-4");
    products.forEach(product =>{
        const price = parseInt(product.getAttribute("data-price"));
        if (fil === "all" || (fil === "0-500" && price <= 500) || (fil === "501-1000" && price > 500 && price <= 1000) || (fil === "1001-1500" && price > 1000 && price <= 1500)){
            product.style.display = "";
        }else{
            product.style.display = "none";
        }
    })
}
// Cart functionality
let cart = JSON.parse(sessionStorage.getItem("cart")) || [];

function addToCart(productElement) {
    const productName = productElement.querySelector("h3").textContent;
    const productPrice = parseFloat(productElement.querySelector("p").textContent.replace("LE ", "").replace(".00", ""));
    const productImage = productElement.querySelector(".product-img").src;
    const productId = productName.toLowerCase().replace(/\s+/g, "-");

    // Check if product already exists in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: productPrice,
            image: productImage,
            quantity: 1
        });
    }
    
    // Save to session storage
    sessionStorage.setItem("cart", JSON.stringify(cart));
    
    // Update cart display
    updateCartDisplay();
    updateCartIcon();
    
    // Show success message
    showCartMessage(`${productName} added to cart!`);
}

function updateCartDisplay() {
    const cartContainer = document.getElementById("cart-container");
    if (!cartContainer) return;
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="cart-empty">
                <p>Your cart is empty</p>
            </div>
        `;
        return;
    }
    
    let cartHTML = `
        <div class="cart-header">
            <h3>Shopping Cart</h3>
            <button class="close-cart" onclick="closeCart()">×</button>
        </div>
        <div class="cart-items">
    `;
    
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        cartHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>LE ${item.price}.00</p>
                    <div class="quantity-controls">
                        <button onclick="updateQuantity('${item.id}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity('${item.id}', 1)">+</button>
                    </div>
                </div>
                <div class="cart-item-total">
                    <p>LE ${itemTotal}.00</p>
                    <button class="remove-item" onclick="removeFromCart('${item.id}')">×</button>
                </div>
            </div>
        `;
    });
    
    cartHTML += `
        </div>
        <div class="cart-footer">
            <div class="cart-total">
                <h3>Total: LE ${total}.00</h3>
            </div>
            <button class="checkout-btn" onclick="checkout()">Checkout</button>
        </div>
    `;
    
    cartContainer.innerHTML = cartHTML;
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        sessionStorage.setItem("cart", JSON.stringify(cart));
        updateCartDisplay();
        updateCartIcon();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    sessionStorage.setItem("cart", JSON.stringify(cart));
    updateCartDisplay();
    updateCartIcon();
    showCartMessage("Item removed from cart");
}

function updateCartIcon() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartItemCount = document.querySelector(".cart-item-count");
    if (cartItemCount) {
        cartItemCount.textContent = cartCount;
        cartItemCount.style.display = cartCount > 0 ? "block" : "none";
    }
}

function showCart() {
    const cartContainer = document.getElementById("cart-container");
    const cartOverlay = document.getElementById("cart-overlay");
    
    if (cartContainer) {
        cartContainer.style.display = "block";
        cartContainer.classList.add("active");
        updateCartDisplay();
        
        // Create overlay if it doesn't exist
        if (!cartOverlay) {
            const overlay = document.createElement("div");
            overlay.id = "cart-overlay";
            overlay.className = "cart-overlay";
            overlay.onclick = closeCart;
            document.body.appendChild(overlay);
        } else {
            cartOverlay.style.display = "block";
        }
    }
}

function closeCart() {
    const cartContainer = document.getElementById("cart-container");
    const cartOverlay = document.getElementById("cart-overlay");
    
    if (cartContainer) {
        cartContainer.classList.remove("active");
        setTimeout(() => {
            cartContainer.style.display = "none";
        }, 300);
    }
    
    if (cartOverlay) {
        cartOverlay.style.display = "none";
    }
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Checkout successful! Total: LE ${total}.00`);
    
    // Clear cart after checkout
    cart = [];
    sessionStorage.removeItem("cart");
    updateCartDisplay();
    updateCartIcon();
    closeCart();
}

function showCartMessage(message) {
    // Create or update cart message
    let messageDiv = document.getElementById("cart-message");
    if (!messageDiv) {
        messageDiv = document.createElement("div");
        messageDiv.id = "cart-message";
        messageDiv.className = "cart-message";
        document.body.appendChild(messageDiv);
    }
    
    messageDiv.textContent = message;
    messageDiv.style.display = "block";
    
    // Hide message after 3 seconds
    setTimeout(() => {
        messageDiv.style.display = "none";
    }, 3000);
}

// Initialize cart and mobile menu functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize cart
    updateCartIcon();
    
    // Mobile Menu Functionality
    const mobileMenuButton = document.getElementById('bar');
    const mobileMenu = document.querySelector('.navbar nav');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const mobileMenuLinks = document.querySelectorAll('.navbar nav a');

    // Toggle mobile menu
    function toggleMobileMenu() {
        mobileMenu.classList.toggle('active');
        mobileMenuOverlay.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
    }

    // Close mobile menu
    function closeMobileMenu() {
        mobileMenu.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    // Event listeners
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', toggleMobileMenu);
    }

    if (mobileMenuOverlay) {
        mobileMenuOverlay.addEventListener('click', closeMobileMenu);
    }

    // Close menu when clicking on navigation links
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && mobileMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
});