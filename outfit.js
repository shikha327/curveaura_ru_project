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
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const errorDiv = document.getElementById('loginError');
    
    // Validation
    if (!username || !password) {
        errorDiv.textContent = 'Please enter both username and password';
        errorDiv.classList.add('show');
        return;
    }
    
    // Get accounts from localStorage
    const accounts = JSON.parse(localStorage.getItem('accounts')) || [];
    
    // Check if account exists with matching credentials
    let accountExists = accounts.some(acc => acc.username === username && acc.password === password);
    
    // If no accounts exist in localStorage, allow login with any credentials (demo mode)
    if (accounts.length === 0) {
        accountExists = true;
        // Create a demo account
        const demoAccount = {
            username: username,
            email: username + '@demo.com',
            password: password,
            createdAt: new Date().toISOString()
        };
        accounts.push(demoAccount);
        localStorage.setItem('accounts', JSON.stringify(accounts));
    }
    
    if (accountExists) {
        // Login successful
        errorDiv.classList.remove('show');
        localStorage.setItem('currentUser', username);
        localStorage.setItem('userEmail', username + '@example.com');
        const loginPage = document.getElementById('loginPage');
        const homePage = document.getElementById('homePage');
        loginPage.style.display = 'none';
        homePage.classList.add('active');
        homePage.style.display = 'block';
        document.getElementById('loginForm').reset();
        initializeUserProfile();
        renderOutfits(outfits);
        console.log('Login successful for:', username);
    } else {
        // Login failed - redirect to signup
        const signupErrorDiv = document.getElementById('signupError');
        signupErrorDiv.textContent = 'Invalid username or password. Create a new account or try again.';
        signupErrorDiv.classList.add('show');
        
        document.getElementById('loginPage').style.display = 'none';
        document.getElementById('signupPage').style.display = 'flex';
        document.getElementById('loginForm').reset();
        console.log('Login failed for:', username);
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

// Back buttons for account pages
document.getElementById('backFromSettingsBtn').addEventListener('click', showHomePage);
document.getElementById('backFromWishlistBtn').addEventListener('click', showHomePage);

function hideAllPages() {
    document.getElementById('homePage').classList.remove('active');
    document.getElementById('homePage').style.display = 'none';
    document.getElementById('settingsPage').classList.remove('active');
    document.getElementById('settingsPage').style.display = 'none';
    document.getElementById('wishlistPage').classList.remove('active');
    document.getElementById('wishlistPage').style.display = 'none';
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

// Search input for filtering outfits by name/type/color/etc.
const searchInput = document.getElementById('searchInput');
if (searchInput) searchInput.addEventListener('input', applyFilters);

Object.values(filters).forEach(filter => {
    filter.addEventListener('change', applyFilters);
});

function applyFilters() {
    const searchTerm = (searchInput && searchInput.value) ? searchInput.value.trim().toLowerCase() : '';

    const filtered = outfits.filter(outfit => {
        const occasionMatch = filters.occasion.value === 'all' || outfit.occasion === filters.occasion.value;
        const seasonMatch = filters.season.value === 'all' || outfit.season === filters.season.value || outfit.season === 'all';
        const typeMatch = filters.type.value === 'all' || outfit.type === filters.type.value;
        const colorMatch = filters.color.value === 'all' || outfit.color === filters.color.value;
        const genderMatch = filters.gender.value === 'all' || outfit.gender === filters.gender.value || outfit.gender === 'unisex';

        // Search matching: check outfit name, type, occasion, color, gender, and product names
        let searchMatch = true;
        if (searchTerm) {
            const nameMatch = outfit.name && outfit.name.toLowerCase().includes(searchTerm);
            const typeMatchSearch = outfit.type && outfit.type.toLowerCase().includes(searchTerm);
            const occasionMatchSearch = outfit.occasion && outfit.occasion.toLowerCase().includes(searchTerm);
            const colorMatchSearch = outfit.color && outfit.color.toLowerCase().includes(searchTerm);
            const genderMatchSearch = outfit.gender && outfit.gender.toLowerCase().includes(searchTerm);
            const products = getProductData(outfit) || [];
            const productMatch = products.some(p => p.name && p.name.toLowerCase().includes(searchTerm));
            searchMatch = nameMatch || typeMatchSearch || occasionMatchSearch || colorMatchSearch || genderMatchSearch || productMatch;
        }

        return occasionMatch && seasonMatch && typeMatch && colorMatch && genderMatch && searchMatch;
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
                <div class="outfit-card">
                    <div class="outfit-image" onclick="showDetail(${outfit.id})">
                        <img src="${outfit.image}" alt="${outfit.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                        <div class="emoji-fallback" style="display:none;">✨</div>
                    </div>
                    <div class="outfit-info">
                        <h3>${outfit.name}</h3>
                        <div class="outfit-tags">
                            <span class="tag">${outfit.occasion}</span>
                            <span class="tag">${outfit.season}</span>
                        </div>
                        <button class="wishlist-btn" onclick="addToWishlist({id: ${outfit.id}, name: '${outfit.name}', image: '${outfit.image}', price: '₹999'})">❤️ Add to Wishlist</button>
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

    // If user is not logged in, show suggested shopping links (no forced login)
    const currentUser = localStorage.getItem('currentUser');

    // Ensure every product has a usable link: if missing, fall back to a Google search for the product/outfit
    const enrichedProducts = products.map(prod => {
        const hasLink = prod && prod.link && prod.link !== '#' && prod.link.trim() !== '';
        const searchQuery = encodeURIComponent((outfit.name || '') + ' ' + (prod.name || 'outfit'));
        return Object.assign({}, prod, {
            link: hasLink ? prod.link : `https://www.google.com/search?q=${searchQuery}`,
            image: prod.image || 'https://placehold.co/200x200?text=No+Image',
            name: prod.name || outfit.name || 'Shop Item',
            price: prod.price || ''
        });
    });

    // Build the blocks HTML with IMAGES
    const blocksHTML = enrichedProducts.map(prod => `
                <a href="${prod.link}" target="_blank" rel="noopener noreferrer" class="product-block">
                    <img src="${prod.image}" alt="${prod.name}" onerror="this.src='https://placehold.co/200x200?text=No+Image'">
                    <h3>${prod.name}</h3>
                    <div class="price">${prod.price}</div>
                    <div class="cta">Shop Now</div>
                </a>
            `).join('');

    // If guest, show a small hint instead of forcing login
    const guestBanner = !currentUser ? `<div class="guest-banner">You're browsing as a guest — here are similar items you can shop online. Sign in to save favorites.</div>` : '';

    // Inject HTML: Header + Grid
    detailCard.innerHTML = `
                <div class="detail-header">
                    <img src="${outfit.image}" alt="${outfit.name}">
                    <h1>${outfit.name}</h1>
                    <p>Complete the look with these items</p>
                    ${guestBanner}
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

// Initialize app on page load: show home with all outfits if user already logged in,
// otherwise keep login page visible. This ensures homepage recommends all outfits initially.
function initApp() {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        // show home page and render all outfits
        initializeUserProfile();
        hideAllPages();
        document.getElementById('homePage').classList.add('active');
        document.getElementById('homePage').style.display = 'block';
        // clear any search input so all outfits show by default
        if (searchInput) searchInput.value = '';
        renderOutfits(outfits);
    } else {
        // ensure login page is visible
        hideAllPages();
        document.getElementById('loginPage').style.display = 'flex';
    }
}

// Run the initializer after DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}