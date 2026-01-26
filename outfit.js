// ==========================================
// OUTFIT DATA - EDIT HERE
// ==========================================
const outfits = [

    {
        id: 1,
        name: "Summer Floral Dress",
        occasion: "casual", season: "summer", type: "dress", color: "multi", gender: "women",
        image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800",
        products: [
            { name: "Sweetheart Neck Flare Maxi", price: "₹485", link: "#", image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400" },
            { name: "Floral Printed Tiered Dress", price: "₹899", link: "#", image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400" }
        ]
    },
    {
        id: 2,
        name: "Classic Black Suit",
        occasion: "formal", season: "all", type: "suit", color: "black", gender: "men",
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800",
        products: [
            { name: "WINTAGE Men's Tuxedo", price: "₹4,179", link: "#", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400" },
            { name: "Raymond Slim Fit Suit", price: "₹5,999", link: "#", image: "https://images.unsplash.com/photo-1598808503744-3ede2140409a?w=400" }
        ]
    },
    {
        id: 3,
        name: "Beach Casual",
        occasion: "casual", season: "summer", type: "casual-wear", color: "white", gender: "unisex",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
        products: [
            { name: "Men's White Linen Shirt", price: "₹1,299", link: "#", image: "https://images.unsplash.com/photo-1598033129183-c4f50c717658?w=400" },
            { name: "Casual Drawstring Shorts", price: "₹649", link: "#", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400" }
        ]
    },
    {
        id: 4,
        name: "Party Sequin Dress",
        occasion: "party", season: "all", type: "dress", color: "red", gender: "women",
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800",
        products: [
            { name: "Berrylush Red Sequin Dress", price: "₹1,249", link: "#", image: "https://images.unsplash.com/photo-1485231183945-3243f1774d25?w=400" },
            { name: "Illi London Sequin Bodycon", price: "₹899", link: "#", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400" }
        ]
    },
    {
        id: 5,
        name: "Business Professional",
        occasion: "business", season: "all", type: "suit", color: "blue", gender: "men",
        image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=800",
        products: [
            { name: "Park Avenue Slim Fit Suit", price: "₹6,999", link: "#", image: "https://images.unsplash.com/photo-1593032465175-481ac7f402a1?w=400" },
            { name: "Louis Philippe Formal Shirt", price: "₹2,199", link: "#", image: "https://images.unsplash.com/photo-1621072156002-e2fcced0b170?w=400" }
        ]
    },
    {
        id: 6,
        name: "Winter Coat Ensemble",
        occasion: "casual", season: "winter", type: "casual-wear", color: "black", gender: "unisex",
        image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=800",
        products: [
            { name: "Fort Collins Winter Jacket", price: "₹2,450", link: "#", image: "https://images.unsplash.com/photo-1544923246-77307dd654ca?w=400" },
            { name: "Woolen Scarf Black", price: "₹550", link: "#", image: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=400" }
        ]
    },
    {
        id: 7,
        name: "Traditional Ethnic Wear",
        occasion: "wedding", season: "all", type: "ethnic", color: "multi", gender: "women",
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800",
        products: [
            { name: "Banarasi Silk Saree", price: "₹3,499", link: "#", image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400" },
            { name: "Designer Jutti", price: "₹899", link: "#", image: "https://images.unsplash.com/photo-1631191001423-f30894766100?w=400" }
        ]
    },
    {
        id: 8, name: "Spring Pastels", occasion: "casual", season: "spring", type: "dress", color: "multi", gender: "women", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=600&fit=crop",
        products: [
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" }
        ]
    },
    {
        id: 9, name: "Gym Activewear", occasion: "casual", season: "all", type: "sportswear", color: "black", gender: "unisex", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=600&fit=crop",
        products: [
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" }
        ]
    },
    {
        id: 10, name: "Fall Sweater Look", occasion: "casual", season: "fall", type: "casual-wear", color: "green", gender: "unisex", image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=600&fit=crop",
        products: [
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" }
        ]
    },
    {
        id: 11, name: "Wedding Guest Attire", occasion: "wedding", season: "all", type: "dress", color: "blue", gender: "women", image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop",
        products: [
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" }
        ]
    },
    {
        id: 12, name: "Evening Gown", occasion: "formal", season: "all", type: "dress", color: "red", gender: "women", image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=600&fit=crop",
        products: [
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" }
        ]
    },
    {
        id: 13, name: "Summer Linen Suit", occasion: "business", season: "summer", type: "suit", color: "white", gender: "men", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=600&fit=crop",
        products: [
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" },
            { name: "", price: "", link: "", image: "" }
        ]
    },
    {
        id: 14,
        name: "Yoga Outfit",
        occasion: "casual", season: "all", type: "sportswear", color: "multi", gender: "unisex",
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800",
        products: [
            { name: "Stretchy Yoga Leggings", price: "₹999", link: "#", image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400" },
            { name: "Cotton Yoga Mat", price: "₹1,200", link: "#", image: "https://images.unsplash.com/photo-1592432678886-f3455137967f?w=400" }
        ]
    },
    {
        id: 15,
        name: "Holiday Party Dress",
        occasion: "party", season: "winter", type: "dress", color: "green", gender: "women",
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800",
        products: [
            { name: "Velvet Green Dress", price: "₹2,100", link: "#", image: "https://images.unsplash.com/photo-1605763240000-7e93b172d754?w=400" },
            { name: "Pointed Toe Pumps", price: "₹1,599", link: "#", image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=400" }
        ]
    },
    {
        id: 16,
        name: "Men's Casual Jeans",
        occasion: "casual", season: "all", type: "casual-wear", color: "blue", gender: "men",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800",
        products: [
            { name: "Levi's 511 Slim Fit", price: "₹2,899", link: "#", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400" },
            { name: "White Polo T-Shirt", price: "₹899", link: "#", image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=400" }
        ]
    },
    {
        id: 17,
        name: "Women's Blazer Set",
        occasion: "business", season: "all", type: "suit", color: "black", gender: "women",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800",
        products: [
            { name: "Formal Slim Blazer", price: "₹2,499", link: "#", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400" },
            { name: "Laptop Handbag Black", price: "₹1,899", link: "#", image: "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=400" }
        ]
    },
    {
        id: 18,
        name: "Men's Tuxedo",
        occasion: "formal", season: "all", type: "suit", color: "black", gender: "men",
        image: "https://images.unsplash.com/photo-1621976498727-9e5d56476276?w=800",
        products: [
            { name: "Premium Slim Tuxedo", price: "₹8,999", link: "#", image: "https://images.unsplash.com/photo-1598532163257-ae3c6b252109?w=400" },
            { name: "Patent Leather Shoes", price: "₹3,499", link: "#", image: "https://images.unsplash.com/photo-1614252329976-477800d6f45c?w=400" }
        ]
    }
];
// Function to handle empty product lists (so the code doesn't break if you forget to add links)
function getProductData(outfit) {
    if (outfit.products) {
        return outfit.products;
    }
    // Return 6 blank placeholders if no links are defined yet
    // Now with a placeholder image logic
    return Array(6).fill({
        name: "Link Coming Soon",
        price: "$ --",
        link: "#",
        image: "https://placehold.co/200x200?text=No+Image" // Fallback placeholder image
    });
}

// Login functionality
document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('loginError');
    
    // Get accounts from localStorage
    const accounts = JSON.parse(localStorage.getItem('accounts')) || [];
    
    // Check if account exists with matching credentials
    const accountExists = accounts.some(acc => acc.username === username && acc.password === password);
    
    if (accountExists) {
        // Login successful
        errorDiv.classList.remove('show');
        localStorage.setItem('currentUser', username);
        const loginPage = document.getElementById('loginPage');
        const homePage = document.getElementById('homePage');
        loginPage.style.display = 'none';
        homePage.classList.add('active');
        homePage.style.display = 'block';
        initializeUserProfile();
        renderOutfits(outfits);
    } else {
        // Login failed - redirect to signup
        const signupErrorDiv = document.getElementById('signupError');
        signupErrorDiv.textContent = 'Account not found. Please create a new account.';
        signupErrorDiv.classList.add('show');
        
        document.getElementById('loginPage').style.display = 'none';
        document.getElementById('signupPage').style.display = 'flex';
        document.getElementById('loginForm').reset();
    }
});

// Sign Up button - show signup form
document.getElementById('signupBtn').addEventListener('click', function (e) {
    e.preventDefault();
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('signupPage').style.display = 'flex';
});

// Back to Login button
document.getElementById('backToLoginBtn').addEventListener('click', function (e) {
    e.preventDefault();
    document.getElementById('signupPage').style.display = 'none';
    document.getElementById('loginPage').style.display = 'flex';
    document.getElementById('signupForm').reset();
    document.getElementById('signupError').classList.remove('show');
});

// Sign Up Form submission
document.getElementById('signupForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const username = document.getElementById('signupUsername').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const errorDiv = document.getElementById('signupError');
    
    // Validation
    if (password !== confirmPassword) {
        errorDiv.textContent = 'Passwords do not match!';
        errorDiv.classList.add('show');
        return;
    }
    
    if (password.length < 6) {
        errorDiv.textContent = 'Password must be at least 6 characters long!';
        errorDiv.classList.add('show');
        return;
    }
    
    // Get existing accounts from localStorage
    const accounts = JSON.parse(localStorage.getItem('accounts')) || [];
    
    // Check if username already exists
    const userExists = accounts.some(acc => acc.username === username);
    if (userExists) {
        errorDiv.textContent = 'Username already exists! Please choose a different one.';
        errorDiv.classList.add('show');
        return;
    }
    
    // Create new account
    const newAccount = {
        username: username,
        email: email,
        password: password,
        createdAt: new Date().toISOString()
    };
    
    accounts.push(newAccount);
    localStorage.setItem('accounts', JSON.stringify(accounts));
    
    // Account created successfully - proceed to home page
    errorDiv.classList.remove('show');
    localStorage.setItem('currentUser', username);
    localStorage.setItem('userEmail', email);
    document.getElementById('signupPage').style.display = 'none';
    const homePage = document.getElementById('homePage');
    homePage.classList.add('active');
    homePage.style.display = 'block';
    initializeUserProfile();
    renderOutfits(outfits);
    document.getElementById('signupForm').reset();
});

// Logout functionality
document.getElementById('logoutBtn').addEventListener('click', logout);
document.getElementById('logoutBtn2').addEventListener('click', logout);

function logout() {
    const loginPage = document.getElementById('loginPage');
    const homePage = document.getElementById('homePage');
    const detailPage = document.getElementById('detailPage');

    homePage.classList.remove('active');
    homePage.style.display = 'none';
    detailPage.classList.remove('active');
    detailPage.style.display = 'none';
    loginPage.style.display = 'flex';
    document.getElementById('loginForm').reset();
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userAvatar');
}

// ==========================================
// ACCOUNT AND PROFILE FUNCTIONALITY
// ==========================================

// Profile dropdown toggle
document.getElementById('profileBtn').addEventListener('click', function(e) {
    e.stopPropagation();
    const dropdown = document.getElementById('profileDropdown');
    dropdown.classList.toggle('active');
});

// Close dropdown when clicking outside
document.addEventListener('click', function() {
    const dropdown = document.getElementById('profileDropdown');
    if (dropdown.classList.contains('active')) {
        dropdown.classList.remove('active');
    }
});

// Initialize user profile
function initializeUserProfile() {
    const username = localStorage.getItem('currentUser');
    const avatar = localStorage.getItem('userAvatar') || 'https://via.placeholder.com/40?text=User';
    
    document.getElementById('userNameDisplay').textContent = username || 'User';
    document.getElementById('userAvatar').src = avatar;
    document.getElementById('settingsAvatar').src = avatar;
    
    const dropdownHeader = document.getElementById('dropdownHeader');
    dropdownHeader.innerHTML = `<div style="color: #667eea; font-weight: 600; margin-bottom: 5px;">${username}</div><div style="font-size: 12px; color: #999;">Manage your account</div>`;
}

// Settings page
document.getElementById('profileSettingsBtn').addEventListener('click', function(e) {
    e.preventDefault();
    const username = localStorage.getItem('currentUser');
    const email = localStorage.getItem('userEmail') || 'user@example.com';
    
    document.getElementById('settingsUsername').value = username;
    document.getElementById('settingsEmail').value = email;
    
    hideAllPages();
    document.getElementById('settingsPage').classList.add('active');
    document.getElementById('settingsPage').style.display = 'block';
});

// Avatar change
document.getElementById('changeAvatarBtn').addEventListener('click', function() {
    document.getElementById('avatarInput').click();
});

document.getElementById('avatarInput').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            const avatarUrl = event.target.result;
            localStorage.setItem('userAvatar', avatarUrl);
            document.getElementById('settingsAvatar').src = avatarUrl;
            document.getElementById('userAvatar').src = avatarUrl;
            alert('Avatar updated successfully!');
        };
        reader.readAsDataURL(file);
    }
});

// Wishlist page
document.getElementById('wishlistBtn').addEventListener('click', function(e) {
    e.preventDefault();
    hideAllPages();
    document.getElementById('wishlistPage').classList.add('active');
    document.getElementById('wishlistPage').style.display = 'block';
    loadWishlist();
});

function loadWishlist() {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const grid = document.getElementById('wishlistGrid');
    const empty = document.getElementById('emptyWishlist');
    
    if (wishlist.length === 0) {
        grid.style.display = 'none';
        empty.style.display = 'block';
        return;
    }
    
    grid.innerHTML = wishlist.map(item => `
        <div class="grid-item">
            <img src="${item.image}" alt="${item.name}" class="grid-item-image">
            <div class="grid-item-info">
                <div class="grid-item-name">${item.name}</div>
                <div class="grid-item-price">${item.price || 'View Details'}</div>
                <button class="remove-btn" onclick="removeFromWishlist('${item.id}')">Remove</button>
            </div>
        </div>
    `).join('');
    empty.style.display = 'none';
}

function addToWishlist(outfit) {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    if (!wishlist.some(item => item.id === outfit.id)) {
        wishlist.push(outfit);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        alert('Added to wishlist!');
    }
}

function removeFromWishlist(id) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    wishlist = wishlist.filter(item => item.id !== id);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    loadWishlist();
}

// Favorites page
document.getElementById('favoritesBtn').addEventListener('click', function(e) {
    e.preventDefault();
    hideAllPages();
    document.getElementById('favoritesPage').classList.add('active');
    document.getElementById('favoritesPage').style.display = 'block';
    loadFavorites();
});

function loadFavorites() {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const grid = document.getElementById('favoritesGrid');
    const empty = document.getElementById('emptyFavorites');
    
    if (favorites.length === 0) {
        grid.style.display = 'none';
        empty.style.display = 'block';
        return;
    }
    
    grid.innerHTML = favorites.map(item => `
        <div class="grid-item">
            <img src="${item.image}" alt="${item.name}" class="grid-item-image">
            <div class="grid-item-info">
                <div class="grid-item-name">${item.name}</div>
                <div class="grid-item-price">${item.price || 'View Details'}</div>
                <button class="remove-btn" onclick="removeFromFavorites('${item.id}')">Remove</button>
            </div>
        </div>
    `).join('');
    empty.style.display = 'none';
}

function addToFavorites(outfit) {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    if (!favorites.some(item => item.id === outfit.id)) {
        favorites.push(outfit);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        alert('Added to favorites!');
    }
}

function removeFromFavorites(id) {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    favorites = favorites.filter(item => item.id !== id);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    loadFavorites();
}

// Recent Searches page
document.getElementById('recentSearchBtn').addEventListener('click', function(e) {
    e.preventDefault();
    hideAllPages();
    document.getElementById('recentSearchPage').classList.add('active');
    document.getElementById('recentSearchPage').style.display = 'block';
    loadRecentSearches();
});

function loadRecentSearches() {
    const searches = JSON.parse(localStorage.getItem('recentSearches')) || [];
    const list = document.getElementById('recentList');
    const empty = document.getElementById('emptyRecent');
    
    if (searches.length === 0) {
        list.style.display = 'none';
        empty.style.display = 'block';
        return;
    }
    
    list.innerHTML = searches.slice(0, 10).map((search, index) => `
        <div class="recent-item">
            <div>
                <div class="recent-item-text">${search.query}</div>
                <div class="recent-item-date">${new Date(search.date).toLocaleDateString()}</div>
            </div>
            <button class="remove-btn" onclick="removeRecentSearch(${index})" style="width: 80px; margin: 0;">Delete</button>
        </div>
    `).join('');
    empty.style.display = 'none';
}

function addRecentSearch(query) {
    const searches = JSON.parse(localStorage.getItem('recentSearches')) || [];
    searches.unshift({ query, date: new Date().toISOString() });
    localStorage.setItem('recentSearches', JSON.stringify(searches));
}

function removeRecentSearch(index) {
    let searches = JSON.parse(localStorage.getItem('recentSearches')) || [];
    searches.splice(index, 1);
    localStorage.setItem('recentSearches', JSON.stringify(searches));
    loadRecentSearches();
}

// Orders page
document.getElementById('myOrdersBtn').addEventListener('click', function(e) {
    e.preventDefault();
    hideAllPages();
    document.getElementById('ordersPage').classList.add('active');
    document.getElementById('ordersPage').style.display = 'block';
    loadOrders();
});

function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const list = document.getElementById('ordersList');
    const empty = document.getElementById('emptyOrders');
    
    if (orders.length === 0) {
        list.style.display = 'none';
        empty.style.display = 'block';
        return;
    }
    
    list.innerHTML = orders.map(order => `
        <div class="order-item">
            <div class="order-header">
                <div>
                    <div class="order-id">Order #${order.id}</div>
                    <div class="order-date">${new Date(order.date).toLocaleDateString()}</div>
                </div>
                <div class="order-status">${order.status}</div>
            </div>
            <div>${order.itemName}</div>
            <div style="margin-top: 10px; font-weight: 600; color: #667eea;">₹${order.price}</div>
        </div>
    `).join('');
    empty.style.display = 'none';
}

function createOrder(outfit) {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const order = {
        id: orders.length + 1,
        itemName: outfit.name,
        price: outfit.price || '999',
        status: 'confirmed',
        date: new Date().toISOString()
    };
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    alert('Order placed successfully!');
}

// Offers page
document.getElementById('offersBtn').addEventListener('click', function(e) {
    e.preventDefault();
    hideAllPages();
    document.getElementById('offersPage').classList.add('active');
    document.getElementById('offersPage').style.display = 'block';
    loadOffers();
});

function loadOffers() {
    const offers = [
        { id: 1, name: '20% Off Formal Wear', discount: '20%', image: 'https://via.placeholder.com/200?text=Offer+1' },
        { id: 2, name: '15% Off Casual Collection', discount: '15%', image: 'https://via.placeholder.com/200?text=Offer+2' },
        { id: 3, name: 'Buy 2 Get 1 Free', discount: 'Special', image: 'https://via.placeholder.com/200?text=Offer+3' }
    ];
    
    const grid = document.getElementById('offersGrid');
    const empty = document.getElementById('emptyOffers');
    
    if (offers.length === 0) {
        grid.style.display = 'none';
        empty.style.display = 'block';
        return;
    }
    
    grid.innerHTML = offers.map(offer => `
        <div class="grid-item">
            <img src="${offer.image}" alt="${offer.name}" class="grid-item-image">
            <div class="grid-item-info">
                <div class="grid-item-name">${offer.name}</div>
                <div class="grid-item-price" style="color: #d32f2f; font-size: 18px;">${offer.discount}</div>
                <button class="remove-btn" style="background: #e3f2fd; color: #1976d2;">Claim Now</button>
            </div>
        </div>
    `).join('');
    empty.style.display = 'none';
}

// Back buttons for account pages
document.getElementById('backFromSettingsBtn').addEventListener('click', showHomePage);
document.getElementById('backFromWishlistBtn').addEventListener('click', showHomePage);
document.getElementById('backFromFavoritesBtn').addEventListener('click', showHomePage);
document.getElementById('backFromRecentBtn').addEventListener('click', showHomePage);
document.getElementById('backFromOrdersBtn').addEventListener('click', showHomePage);
document.getElementById('backFromOffersBtn').addEventListener('click', showHomePage);

function hideAllPages() {
    document.getElementById('homePage').classList.remove('active');
    document.getElementById('homePage').style.display = 'none';
    document.getElementById('settingsPage').classList.remove('active');
    document.getElementById('settingsPage').style.display = 'none';
    document.getElementById('wishlistPage').classList.remove('active');
    document.getElementById('wishlistPage').style.display = 'none';
    document.getElementById('favoritesPage').classList.remove('active');
    document.getElementById('favoritesPage').style.display = 'none';
    document.getElementById('recentSearchPage').classList.remove('active');
    document.getElementById('recentSearchPage').style.display = 'none';
    document.getElementById('ordersPage').classList.remove('active');
    document.getElementById('ordersPage').style.display = 'none';
    document.getElementById('offersPage').classList.remove('active');
    document.getElementById('offersPage').style.display = 'none';
    document.getElementById('detailPage').classList.remove('active');
    document.getElementById('detailPage').style.display = 'none';
}

function showHomePage() {
    hideAllPages();
    document.getElementById('homePage').classList.add('active');
    document.getElementById('homePage').style.display = 'block';
}

// Set logout button for all account pages
document.querySelectorAll('.logout-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        if (e) e.preventDefault();
        logout();
    });
});

// Back button functionality
document.getElementById('backBtn').addEventListener('click', function () {
    document.getElementById('detailPage').classList.remove('active');
    document.getElementById('detailPage').style.display = 'none';
    document.getElementById('homePage').classList.add('active');
    document.getElementById('homePage').style.display = 'block';
});

// Filter functionality
const filters = {
    occasion: document.getElementById('occasionFilter'),
    season: document.getElementById('seasonFilter'),
    type: document.getElementById('typeFilter'),
    color: document.getElementById('colorFilter'),
    gender: document.getElementById('genderFilter')
};

Object.values(filters).forEach(filter => {
    filter.addEventListener('change', applyFilters);
});

function applyFilters() {
    const filtered = outfits.filter(outfit => {
        const occasionMatch = filters.occasion.value === 'all' || outfit.occasion === filters.occasion.value;
        const seasonMatch = filters.season.value === 'all' || outfit.season === filters.season.value || outfit.season === 'all';
        const typeMatch = filters.type.value === 'all' || outfit.type === filters.type.value;
        const colorMatch = filters.color.value === 'all' || outfit.color === filters.color.value;
        const genderMatch = filters.gender.value === 'all' || outfit.gender === filters.gender.value || outfit.gender === 'unisex';
        return occasionMatch && seasonMatch && typeMatch && colorMatch && genderMatch;
    });

    renderOutfits(filtered);
}

function renderOutfits(outfitsToRender) {
    const grid = document.getElementById('outfitsGrid');
    const noResults = document.getElementById('noResults');

    if (outfitsToRender.length === 0) {
        grid.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }

    grid.style.display = 'grid';
    noResults.style.display = 'none';

    grid.innerHTML = outfitsToRender.map(outfit => `
                <div class="outfit-card" onclick="showDetail(${outfit.id})">
                    <div class="outfit-image">
                        <img src="${outfit.image}" alt="${outfit.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                        <div class="emoji-fallback" style="display:none;">✨</div>
                    </div>
                    <div class="outfit-info">
                        <h3>${outfit.name}</h3>
                        <div class="outfit-tags">
                            <span class="tag">${outfit.occasion}</span>
                            <span class="tag">${outfit.season}</span>
                        </div>
                    </div>
                </div>
            `).join('');
}

// ==========================================
// DETAIL VIEW FUNCTION (UPDATED)
// ==========================================
function showDetail(outfitId) {
    const outfit = outfits.find(o => o.id === outfitId);
    if (!outfit) return;

    // Get the list of 6 products for this specific outfit
    const products = getProductData(outfit);

    const detailCard = document.getElementById('detailCard');
    // Build the blocks HTML with IMAGES
    const blocksHTML = products.map(prod => `
                <a href="${prod.link}" target="_blank" class="product-block">
                    <img src="${prod.image}" alt="${prod.name}" onerror="this.src='https://placehold.co/200x200?text=No+Image'">
                    <h3>${prod.name}</h3>
                    <div class="price">${prod.price}</div>
                    <div class="cta">Shop Now</div>
                </a>
            `).join('');

    // Inject HTML: Header + Grid
    detailCard.innerHTML = `
                <div class="detail-header">
                    <img src="${outfit.image}" alt="${outfit.name}">
                    <h1>${outfit.name}</h1>
                    <p>Complete the look with these items</p>
                </div>

                <div class="product-grid-container">
                    ${blocksHTML}
                </div>
            `;

    document.getElementById('homePage').classList.remove('active');
    document.getElementById('homePage').style.display = 'none';
    document.getElementById('detailPage').classList.add('active');
    document.getElementById('detailPage').style.display = 'block';
}