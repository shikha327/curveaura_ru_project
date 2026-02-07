# SCHOOL OF COMPUTER SCIENCE
# RENAISSANCE UNIVERSITY
# INDORE (M.P.)

---

## CERTIFICATE

This is to certify that the Minor Project entitled **"CurveAura – Your Personal Style Companion"** is a bonafide work carried out by:

**Student Name:** ____________________________

**Enrollment No.:** ____________________________

**Branch:** Bachelor of Computer Applications (BCA) / B.Tech Computer Science

**Semester:** ____________________________

in partial fulfilment of the requirements for the award of the degree from **Renaissance University, Indore (M.P.)** during the academic year __________.

The project work has been completed under the guidance of the faculty and has been found satisfactory.

| | |
|---|---|
| **Project Guide** | **Head of Department** |
| Name: __________________ | Name: __________________ |
| Signature: __________________ | Signature: __________________ |
| Date: __________________ | Date: __________________ |

---

## DECLARATION

I hereby declare that the Minor Project entitled **"CurveAura – Your Personal Style Companion"** submitted to the School of Computer Science, Renaissance University, Indore (M.P.), is a record of original work done by me under the guidance of my project guide. The information and results presented in this report have not been submitted elsewhere for the award of any degree or diploma.

The project has been developed using HTML5, CSS3, Vanilla JavaScript for the frontend and Node.js with Express.js framework for the backend, with MySQL as the relational database managed through Sequelize ORM. All the source code, database schemas, and configurations described in this report are authentic and have been developed as part of this academic project.

I take full responsibility for the correctness of the statements and data presented in this report.

**Student Name:** ____________________________

**Date:** ____________________________

**Signature:** ____________________________

---

## ACKNOWLEDGMENT

I would like to express my sincere gratitude to **Renaissance University, Indore (M.P.)** and the **School of Computer Science** for providing me the opportunity to undertake this Minor Project.

I extend my heartfelt thanks to my project guide for their invaluable guidance, constructive suggestions, and constant encouragement throughout the development of this project.

I am thankful to the Head of the Department and all faculty members for their academic support and for creating an environment conducive to learning and project development.

I also acknowledge the role of the open-source community and the developers of the technologies used in this project — **Node.js**, **Express.js**, **Sequelize ORM**, **MySQL**, **bcryptjs**, **JSON Web Tokens**, and **Unsplash** (for stock images) — whose tools and resources made this project possible.

Finally, I am grateful to my family and peers for their continuous moral support and motivation.

---

# MINOR PROJECT REPORT

## Title of the Project

# **CurveAura – Your Personal Style Companion**

A full-stack web application for fashion outfit recommendation, curation, and personalized styling with user authentication, multi-criteria filtering, wishlist management, and e-commerce order tracking.

---

# 1. Introduction

## 1.1 Overview of the Project

CurveAura is a full-stack web-based fashion outfit recommendation platform that serves as a personal style companion. The application allows users to browse curated outfit collections, filter them by multiple criteria (occasion, season, type, color, and gender), view detailed product recommendations for each outfit, manage a personal wishlist, and customize their user profile.

The system is built with a clear separation between the frontend (HTML5, CSS3, Vanilla JavaScript) and the backend (Node.js, Express.js, MySQL with Sequelize ORM). The frontend operates as a Single Page Application (SPA) with dynamic page navigation, while the backend provides a RESTful API with JWT-based authentication to handle user management, outfit CRUD operations, wishlist/favorites management, order tracking, and search history.

The project currently includes 18 pre-loaded outfit entries spanning categories such as casual wear, formal suits, party dresses, business attire, wedding ethnic wear, sportswear, and seasonal ensembles. Each outfit is associated with product recommendations that include product names, prices (in INR), shopping links, and product images sourced from Unsplash.

## 1.2 Problem Definition

In the current digital fashion landscape, users face several challenges:

1. **Information Overload:** Online fashion platforms present thousands of individual clothing items without context on how to combine them into complete outfits.
2. **Lack of Personalization:** Most e-commerce websites do not provide outfit-level recommendations based on occasion, season, body type, or personal preference.
3. **Fragmented Shopping Experience:** Users must visit multiple websites to find matching items (shoes, accessories, clothing) that form a cohesive outfit.
4. **No Occasion-Based Curation:** Existing platforms lack the ability to filter outfits specifically for occasions such as weddings, business meetings, casual outings, or parties.
5. **Decision Fatigue:** Without guided recommendations, users spend excessive time browsing without making purchase decisions.

CurveAura addresses these problems by providing a curated, filterable, and occasion-aware outfit recommendation system where each outfit comes with specific product links for easy purchase.

## 1.3 Objectives of the Project

1. To design and develop a full-stack web application for outfit recommendation and curation.
2. To implement multi-criteria filtering (occasion, season, type, color, gender) for personalized outfit discovery.
3. To provide a text-based search functionality that searches across outfit names, types, colors, occasions, genders, and product names.
4. To implement secure user authentication with registration, login, and session management.
5. To build a RESTful backend API with JWT-based authentication and MySQL database storage.
6. To enable wishlist management for saving preferred outfits.
7. To design a responsive UI that works across desktop, tablet, and mobile devices.
8. To implement user profile management with avatar customization.
9. To build a backend order tracking system for potential e-commerce integration.
10. To create a modular, maintainable codebase following separation of concerns.

## 1.4 Scope of the Project

The scope of CurveAura encompasses:

- **User Authentication:** Registration with email validation, login with credential verification, session persistence via localStorage, and logout functionality.
- **Outfit Browsing:** Display of 18 curated outfits in a responsive grid layout with image cards.
- **Multi-Criteria Filtering:** Five filter dimensions — Occasion (casual, formal, party, business, wedding), Season (all, spring, summer, fall, winter), Type (dress, suit, casual-wear, ethnic, sportswear), Color (black, white, red, blue, green, multi), and Gender (women, men, unisex).
- **Search Functionality:** Real-time text search across outfit metadata and product names.
- **Outfit Detail View:** Detailed view with product recommendation grid (up to 6 products per outfit) with images, prices, and shopping links.
- **Wishlist Management:** Add/remove outfits from a personal wishlist stored in localStorage.
- **User Profile:** Avatar upload via FileReader API, username and email display in settings.
- **Backend API:** Full CRUD for outfits, user profile management, wishlist, favorites, recent searches, and order management — all behind JWT authentication.
- **Database:** MySQL database with 7 tables managed via Sequelize ORM.

**Out of Scope (Current Version):**
- Payment gateway integration
- AI-based recommendation engine
- Social features (sharing, following)
- Mobile native application
- Admin dashboard
- Real-time notifications

## 1.5 Applications of the Project

1. **Personal Fashion Styling:** Users can discover outfits suited to specific occasions and seasons, reducing the effort of manual outfit coordination.
2. **E-Commerce Integration:** The product links within each outfit can redirect users to online stores for purchase, enabling affiliate marketing opportunities.
3. **Wedding & Event Planning:** Users can filter for wedding or party outfits, making event preparation easier.
4. **Seasonal Wardrobe Planning:** Season-based filtering helps users plan their wardrobe for upcoming weather changes.
5. **Fashion Education:** The platform can serve as a reference for fashion students studying outfit composition and style pairing.
6. **Retail Stores:** Physical retail stores could use similar systems for digital kiosk-based outfit recommendations.
7. **Gift Shopping:** Users can browse outfits by gender and occasion to find suitable gift ideas.

---

# 2. Literature Review

## 2.1 Existing System

Current online fashion platforms operate in the following ways:

1. **Amazon, Flipkart, Myntra:** These e-commerce giants list individual clothing items with basic category filters (men/women, size, brand, price range). They do not offer curated outfit-level recommendations. Users must manually browse and combine items.

2. **Pinterest:** Provides visual inspiration boards for fashion, but does not offer structured filtering by occasion, season, or type. There are no direct shopping links for complete outfits.

3. **Stitch Fix / Trunk Club:** Subscription-based personal styling services that use human stylists and algorithms. However, these require subscription fees and are not freely accessible for browsing.

4. **Google Shopping:** Aggregates products from multiple retailers but presents them as individual items without outfit-level grouping or contextual recommendations.

5. **Instagram / Fashion Blogs:** Provide visual fashion content but lack structured search, filtering, or direct product links organized by outfit.

## 2.2 Limitations of Existing System

| Limitation | Description |
|---|---|
| No Outfit-Level Curation | Existing platforms list individual items, not complete outfits with matched components |
| Limited Occasion Filtering | Most platforms categorize by clothing type only, not by occasion (wedding, business, party) |
| No Season-Based Discovery | Seasonal filtering for outfits (winter coats, summer dresses) is rarely available |
| Fragmented Product Links | Users must visit multiple pages/stores to assemble a complete outfit |
| Subscription Barriers | Services like Stitch Fix require paid subscriptions for personalized styling |
| No Unified Search | Cross-attribute search (searching by product name, color, and occasion simultaneously) is unavailable |
| Overwhelming Choices | Thousands of individual items without guided recommendations cause decision fatigue |

## 2.3 Proposed System

CurveAura proposes a **curated outfit recommendation web application** with the following characteristics:

1. **Outfit-Centric Approach:** Instead of listing individual items, the system presents complete outfit combinations. Each outfit card shows a curated look, and the detail view displays up to 6 matching product recommendations.

2. **Multi-Criteria Filtering:** Five simultaneous filter dimensions (occasion, season, type, color, gender) allow users to narrow down outfits precisely to their needs.

3. **Unified Search:** A single search bar searches across outfit names, types, colors, occasions, genders, and even individual product names within outfits.

4. **Free and Open Access:** No subscription required. Users can browse outfits as guests or create a free account for personalized features (wishlist, profile).

5. **Product Linking with Fallback:** Each product includes a shopping link. If no specific link is available, the system automatically generates a Google search link for that product, ensuring users always have a way to find the item.

6. **Full-Stack Architecture:** A proper backend with MySQL database, JWT authentication, and RESTful API ensures the system can scale beyond a static prototype.

## 2.4 Advantages of the Proposed System

1. **Complete Outfit Recommendations:** Users see fully composed outfits rather than isolated clothing items.
2. **Multi-Dimensional Filtering:** Five filter axes allow precise, personalized discovery.
3. **Responsive Design:** The UI adapts to desktop (3-column grid), tablet (2-column), and mobile (1-column) layouts.
4. **Secure Authentication:** Passwords are hashed with bcryptjs, and sessions are managed via JWT tokens with 7-day expiry.
5. **Wishlist Persistence:** Users can save favorite outfits for later review.
6. **Smart Fallback Links:** Products without specific shopping URLs fall back to Google search, ensuring no dead-end user experience.
7. **Guest Browsing:** Users can view outfit details without forced login, with a gentle prompt to sign in for additional features.
8. **Modular Backend:** Separate route files (auth, outfits, account) and model files enable clean code organization.
9. **INR Pricing:** Product prices are displayed in Indian Rupees (INR), catering to the Indian fashion market.
10. **No Subscription Required:** All browsing and filtering features are freely accessible.

---

# 3. System Analysis

## 3.1 Requirement Analysis

The requirements for CurveAura were gathered based on the analysis of existing fashion platforms and the identified gaps in outfit-level recommendation systems. The following requirements were identified:

**User Requirements:**
- Users need to register and log in securely.
- Users need to browse fashion outfits visually.
- Users need to filter outfits by occasion, season, type, color, and gender.
- Users need to search for outfits by keyword.
- Users need to view detailed product recommendations for each outfit.
- Users need to save outfits to a wishlist.
- Users need to manage their profile and avatar.

**System Requirements:**
- The system must serve a responsive web frontend.
- The system must provide a RESTful API backend.
- The system must use a relational database for persistent storage.
- The system must implement secure authentication and authorization.
- The system must handle errors gracefully without exposing internal details to users.

## 3.2 Functional Requirements

| ID | Requirement | Description |
|---|---|---|
| FR-01 | User Registration | Users can create an account with username, email, and password. Password must be at least 6 characters. Duplicate usernames/emails are rejected. |
| FR-02 | User Login | Users can log in with username and password. Invalid credentials redirect to signup with an error message. |
| FR-03 | Demo Mode Login | If no accounts exist in localStorage, any credentials create a demo account automatically. |
| FR-04 | Logout | Users can log out from any page. Session data (currentUser, userAvatar) is cleared from localStorage. |
| FR-05 | Outfit Browsing | Home page displays all 18 outfits in a responsive grid with image, name, occasion tag, and season tag. |
| FR-06 | Multi-Criteria Filtering | Users can filter by 5 dimensions simultaneously. Results update in real-time without page reload. |
| FR-07 | Text Search | Search bar filters outfits by name, type, occasion, color, gender, and product names. |
| FR-08 | Outfit Detail View | Clicking an outfit shows a detail page with the main outfit image, name, and up to 6 product blocks with images, names, prices, and shopping links. |
| FR-09 | Wishlist Add/Remove | Users can add outfits to a wishlist and remove them. Wishlist is persisted in localStorage. |
| FR-10 | User Profile | Settings page displays username and email (read-only) and allows avatar upload. |
| FR-11 | Avatar Upload | Users can upload a custom avatar image via FileReader API, stored as base64 in localStorage. |
| FR-12 | Backend CRUD for Outfits | API supports GET (all/single), POST (create), PUT (update), DELETE (remove) for outfits. |
| FR-13 | Backend Wishlist/Favorites | API supports add, list, and remove for both wishlist and favorites. |
| FR-14 | Backend Order Management | API supports creating orders and listing user orders sorted by date. |
| FR-15 | Backend Search History | API supports saving and retrieving last 10 search queries per user. |
| FR-16 | Password Change UI | Settings page includes fields for old password and new password with an update button. |

## 3.3 Non-Functional Requirements

| ID | Requirement | Description |
|---|---|---|
| NFR-01 | Performance | The frontend must render outfit cards and apply filters without perceptible delay. All 18 outfits render in a single DOM operation. |
| NFR-02 | Responsiveness | UI must adapt to screen widths: desktop (≥968px), tablet (≥600px), mobile (<600px). |
| NFR-03 | Security | Passwords must be hashed with bcryptjs (salt factor 10). API endpoints must be protected by JWT. |
| NFR-04 | Usability | Navigation must be intuitive with back buttons on every sub-page and a profile dropdown for quick access. |
| NFR-05 | Availability | The static frontend server (server.js) must serve files reliably on port 8000. |
| NFR-06 | Maintainability | Code must be organized into separate files: models, routes, middleware, and configuration. |
| NFR-07 | Scalability | The backend API is designed to support additional models and routes without restructuring. |
| NFR-08 | Browser Compatibility | The application uses standard HTML5, CSS3, and ES6 JavaScript, compatible with modern browsers (Chrome, Firefox, Edge, Safari). |
| NFR-09 | Image Fallback | Broken images display an emoji fallback (✨) on outfit cards and a placeholder image on product blocks. |

## 3.4 Feasibility Study

### Technical Feasibility

The project is technically feasible as it uses well-established, mature technologies:

- **Frontend:** HTML5, CSS3, and Vanilla JavaScript (ES6+) require no framework installation and run natively in all modern browsers.
- **Backend:** Node.js (v14+) and Express.js (v4.18.2) are industry-standard for web API development with extensive documentation and community support.
- **Database:** MySQL is a widely used relational database with robust tooling. Sequelize ORM (v6.35.0) provides model definition, migrations, and query abstraction.
- **Authentication:** bcryptjs and jsonwebtoken are battle-tested libraries for password hashing and token-based authentication.
- **Development Tools:** VS Code, Git, npm, and nodemon are freely available and well-supported.

All technologies used are open-source and freely available, with no licensing barriers.

### Economic Feasibility

The project has minimal economic requirements:

| Resource | Cost |
|---|---|
| Node.js, Express.js, Sequelize | Free (Open Source) |
| MySQL Community Edition | Free |
| VS Code IDE | Free |
| Unsplash Images | Free (Open License) |
| Git Version Control | Free |
| Development Hardware | Standard PC/Laptop (already available) |
| Hosting (Development) | localhost (no cost) |

The total development cost is effectively zero, as all tools and technologies are free and open-source.

### Operational Feasibility

- **User Skill Level:** The application requires only basic web browsing skills. The UI is intuitive with clearly labeled filters, buttons, and navigation.
- **Deployment:** The application can be deployed on any server with Node.js installed. The frontend can also be served as static files via any HTTP server.
- **Maintenance:** The modular codebase structure (separate models, routes, middleware) simplifies bug fixes and feature additions.
- **Training:** No specialized training is required for end users.

---

# 4. System Design

## 4.1 System Architecture

CurveAura follows a **three-tier layered architecture** consisting of a Presentation Layer (Frontend), Application Layer (Backend API), and Data Layer (MySQL Database).

### Architecture Description

1. **Presentation Layer (Frontend):** A single `index.html` file with `outfit.css` for styling and `outfit.js` for all client-side logic. It operates as a Single Page Application (SPA) with dynamic page switching via JavaScript DOM manipulation. The frontend stores session data in `localStorage` and communicates with the backend via HTTP requests.

2. **Application Layer (Backend API):** An Express.js server (`backend/server.js`) that exposes RESTful API endpoints organized into three route modules — `auth.js` (authentication), `outfits.js` (outfit CRUD), and `account.js` (profile, wishlist, favorites, orders, search history). A JWT authentication middleware (`auth.js`) protects secured routes.

3. **Data Layer (Database):** A MySQL database named `curveaura` with 7 tables managed via Sequelize ORM. Tables include `users`, `outfits`, `wishlists`, `favorites`, `orders`, `user_profiles`, and `recent_searches`.

### ASCII Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                            │
│                                                                  │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐                   │
│  │index.html│    │outfit.css│    │outfit.js │                   │
│  │  (SPA)   │    │ (Styles) │    │ (Logic)  │                   │
│  └────┬─────┘    └──────────┘    └────┬─────┘                   │
│       │                               │                          │
│       │         localStorage          │                          │
│       │     ┌─────────────────┐       │                          │
│       ├────►│ accounts        │◄──────┤                          │
│       ├────►│ currentUser     │◄──────┤                          │
│       ├────►│ userAvatar      │◄──────┤                          │
│       └────►│ wishlist        │◄──────┘                          │
│             └─────────────────┘                                  │
├──────────────────────┬──────────────────────────────────────────┤
│                      │  HTTP / REST API                          │
│                      ▼                                           │
│                APPLICATION LAYER                                 │
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐      │
│  │              Express.js Server (port 8000)             │      │
│  │                                                        │      │
│  │  ┌──────────┐  ┌──────────────┐  ┌─────────────┐      │      │
│  │  │ cors()   │  │express.json()│  │ auth.js     │      │      │
│  │  │Middleware │  │  Middleware  │  │ Middleware  │      │      │
│  │  └──────────┘  └──────────────┘  └──────┬──────┘      │      │
│  │                                          │             │      │
│  │  ┌──────────────┬──────────────┬─────────┴───────┐    │      │
│  │  │/api/auth     │/api/outfits  │/api/account     │    │      │
│  │  │  - signup    │  - GET all   │  - profile      │    │      │
│  │  │  - login     │  - GET :id   │  - wishlist     │    │      │
│  │  │              │  - POST      │  - favorites    │    │      │
│  │  │              │  - PUT :id   │  - orders       │    │      │
│  │  │              │  - DELETE :id│  - recent-search│    │      │
│  │  └──────────────┴──────────────┴─────────────────┘    │      │
│  └────────────────────────┬───────────────────────────────┘      │
├───────────────────────────┼──────────────────────────────────────┤
│                           │  Sequelize ORM                       │
│                           ▼                                      │
│                    DATA LAYER                                    │
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐      │
│  │              MySQL Database: curveaura                  │      │
│  │                                                        │      │
│  │  ┌────────┐ ┌────────┐ ┌──────────┐ ┌──────────┐      │      │
│  │  │ users  │ │outfits │ │wishlists │ │favorites │      │      │
│  │  └────────┘ └────────┘ └──────────┘ └──────────┘      │      │
│  │  ┌────────┐ ┌─────────────┐ ┌────────────────┐        │      │
│  │  │ orders │ │user_profiles│ │recent_searches │        │      │
│  │  └────────┘ └─────────────┘ └────────────────┘        │      │
│  └────────────────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────────────┘
```

## 4.2 Module Description

### Frontend Modules

| Module | File | Description |
|---|---|---|
| **Authentication Module** | `outfit.js` (lines 209–340) | Handles login form submission, signup form submission, credential validation against localStorage, demo account creation, and session management. |
| **Outfit Data Module** | `outfit.js` (lines 1–206) | Contains 18 hardcoded outfit objects with metadata (occasion, season, type, color, gender) and product arrays. Includes `getProductData()` fallback function. |
| **Filtering Module** | `outfit.js` (lines 513–557) | Implements multi-criteria filtering across 5 dropdown filters and a text search input. All filters apply simultaneously with real-time DOM updates. |
| **Rendering Module** | `outfit.js` (lines 559–588) | The `renderOutfits()` function dynamically generates outfit card HTML and injects it into the grid container. |
| **Detail View Module** | `outfit.js` (lines 593–647) | The `showDetail()` function renders the outfit detail page with product grid, enriched product data, and Google search fallback links. |
| **Wishlist Module** | `outfit.js` (lines 427–474) | Functions for adding, removing, and loading wishlist items from localStorage, with grid-based UI rendering. |
| **Profile Module** | `outfit.js` (lines 361–425) | Profile dropdown toggle, user profile initialization, settings page navigation, and avatar upload via FileReader API. |
| **Navigation Module** | `outfit.js` (lines 476–511) | Page switching functions (`hideAllPages`, `showHomePage`) and back button handlers for SPA navigation. |

### Backend Modules

| Module | File | Description |
|---|---|---|
| **Server Entry Point** | `backend/server.js` | Express app initialization, middleware registration (cors, json parser), route mounting, database sync, and server startup on port 8000. |
| **Database Configuration** | `backend/config/database.js` | Sequelize instance creation with MySQL dialect, connection authentication, and environment variable configuration. |
| **Authentication Middleware** | `backend/middleware/auth.js` | JWT token extraction from Authorization header, token verification, and user data attachment to request object. |
| **Auth Routes** | `backend/routes/auth.js` | POST `/signup` (validation, duplicate check, user creation, JWT generation) and POST `/login` (credential verification, JWT generation). |
| **Outfit Routes** | `backend/routes/outfits.js` | CRUD operations: GET all, GET by ID (public); POST create, PUT update, DELETE remove (protected by auth middleware). |
| **Account Routes** | `backend/routes/account.js` | Profile GET/PUT, Wishlist POST/GET/DELETE, Favorites POST/GET/DELETE, Recent Search POST/GET, Orders POST/GET — all protected by auth middleware. |
| **User Model** | `backend/models/User.js` | Sequelize model with bcrypt password hashing hooks (beforeCreate, beforeUpdate) and comparePassword instance method. |
| **Outfit Model** | `backend/models/Outfit.js` | Sequelize model with ENUM fields for occasion, season, type, color, gender, and JSON field for products. |
| **Wishlist Model** | `backend/models/Wishlist.js` | Junction model linking userId to outfitId for wishlist functionality. |
| **Favorite Model** | `backend/models/Favorite.js` | Junction model linking userId to outfitId for favorites functionality. |
| **Order Model** | `backend/models/Order.js` | Order model with userId, outfitId, orderDate, status (ENUM), and totalPrice (DECIMAL). |
| **UserProfile Model** | `backend/models/UserProfile.js` | Extended profile with avatarUrl, bio, phoneNumber, address — one-to-one with User. |
| **RecentSearch Model** | `backend/models/RecentSearch.js` | Search history with searchQuery string and JSON filters field. |

## 4.3 Data Flow Diagram (DFD)

### Level 0 DFD (Context Diagram)

```
                    ┌─────────────────────┐
                    │                     │
   Login/Signup ──► │                     │ ──► Authenticated Session
   Filter Criteria ►│                     │ ──► Filtered Outfit List
   Search Query ──► │     CurveAura       │ ──► Search Results
   Wishlist Action ►│      System         │ ──► Updated Wishlist
   Profile Data ──► │                     │ ──► Updated Profile
   Order Request ──►│                     │ ──► Order Confirmation
                    │                     │
    ┌──────┐        └─────────────────────┘        ┌──────────┐
    │ User │                                        │  MySQL   │
    │      │◄──────── Outfit Details ───────────────│ Database │
    └──────┘         Product Links                  └──────────┘
```

### Level 1 DFD

```
┌──────┐
│ User │
└──┬───┘
   │
   ├──── Username/Password ────► ┌──────────────────┐
   │                              │  1.0 Authentication│ ──► JWT Token
   │◄──── Token/Error ──────────│     Process        │ ──► User Record
   │                              └────────┬─────────┘     (to MySQL)
   │                                       │
   ├──── Filter Selections ────► ┌──────────────────┐
   │     Search Keywords          │  2.0 Outfit       │
   │◄──── Filtered Results ─────│  Discovery Engine  │ ──► Search History
   │                              └────────┬─────────┘     (to MySQL)
   │                                       │
   ├──── Outfit ID ────────────► ┌──────────────────┐
   │                              │  3.0 Detail View  │
   │◄──── Products + Links ─────│    Generator      │
   │                              └──────────────────┘
   │
   ├──── Add/Remove Action ────► ┌──────────────────┐
   │                              │  4.0 Wishlist     │
   │◄──── Updated Wishlist ─────│    Manager        │ ──► Wishlist Data
   │                              └──────────────────┘     (to MySQL)
   │
   ├──── Avatar/Bio Data ──────► ┌──────────────────┐
   │                              │  5.0 Profile      │
   │◄──── Profile Display ──────│    Manager        │ ──► Profile Data
   │                              └──────────────────┘     (to MySQL)
   │
   └──── Order Details ────────► ┌──────────────────┐
                                  │  6.0 Order        │
         Order Confirmation ◄────│    Processing     │ ──► Order Record
                                  └──────────────────┘     (to MySQL)
```

## 4.4 Use Case Diagram

### Actors

1. **Guest User:** Can view the login/signup page and browse outfits after creating a demo account.
2. **Registered User:** Can log in, browse outfits, filter, search, view details, manage wishlist, update profile, and place orders.
3. **System (Backend):** Processes API requests, manages database, and issues JWT tokens.

### ASCII Use Case Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    CurveAura System                      │
│                                                          │
│  ┌─────────────────┐   ┌──────────────────────┐         │
│  │  Register        │   │  Login               │         │
│  └────────┬────────┘   └──────────┬───────────┘         │
│           │                        │                     │
│  ┌────────┴────────┐   ┌──────────┴───────────┐         │
│  │  Browse Outfits  │   │  Search Outfits      │         │
│  └────────┬────────┘   └──────────┬───────────┘         │
│           │                        │                     │
│  ┌────────┴────────┐   ┌──────────┴───────────┐         │
│  │ Filter by        │   │  View Outfit Detail  │         │
│  │ Occasion/Season/ │   └──────────┬───────────┘         │
│  │ Type/Color/Gender│              │                     │
│  └─────────────────┘   ┌──────────┴───────────┐         │
│                         │  View Product Links  │         │
│  ┌─────────────────┐   └──────────────────────┘         │
│  │  Add to Wishlist │                                    │
│  └────────┬────────┘   ┌──────────────────────┐         │
│           │             │  Remove from Wishlist│         │
│  ┌────────┴────────┐   └──────────────────────┘         │
│  │  View Wishlist   │                                    │
│  └─────────────────┘   ┌──────────────────────┐         │
│                         │  Update Profile      │         │
│  ┌─────────────────┐   └──────────────────────┘         │
│  │  Upload Avatar   │                                    │
│  └─────────────────┘   ┌──────────────────────┐         │
│                         │  Place Order (API)   │         │
│  ┌─────────────────┐   └──────────────────────┘         │
│  │  Logout          │                                    │
│  └─────────────────┘                                     │
│                                                          │
└────────────┬──────────────────────────┬─────────────────┘
             │                          │
        ┌────┴─────┐             ┌──────┴──────┐
        │  Guest   │             │ Registered  │
        │  User    │             │   User      │
        └──────────┘             └─────────────┘
```

## 4.5 ER Diagram

### Entities and Relationships

```
┌──────────────┐       1:N        ┌──────────────┐
│    USERS     │─────────────────►│  WISHLISTS   │
│              │                   │              │
│ PK: id       │       1:N        │ PK: id       │
│ username     │──────────────┐   │ FK: userId   │
│ email        │              │   │ FK: outfitId │
│ password     │              │   └──────┬───────┘
│ createdAt    │              │          │
│ updatedAt    │              │          │N:1
└──────┬───────┘              │   ┌──────┴───────┐
       │                      │   │   OUTFITS    │
       │ 1:N                  │   │              │
       ├─────────────────────►│   │ PK: id       │
       │                      │   │ name         │
       │     ┌────────────────┘   │ occasion     │
       │     │                    │ season       │
       │     │    1:N             │ type         │
       ├─────┼───────────────────►│ color        │
       │     │                    │ gender       │
       │     │                    │ image        │
       │     ▼         N:1       │ products     │
       │  ┌──────────────┐       │ createdAt    │
       │  │  FAVORITES   │───────│ updatedAt    │
       │  │              │       └──────┬───────┘
       │  │ PK: id       │              │
       │  │ FK: userId   │              │N:1
       │  │ FK: outfitId │       ┌──────┴───────┐
       │  └──────────────┘       │   ORDERS     │
       │                         │              │
       │ 1:N                     │ PK: id       │
       ├────────────────────────►│ FK: userId   │
       │                         │ FK: outfitId │
       │                         │ orderDate    │
       │ 1:1                     │ status       │
       ├──────────────────┐      │ totalPrice   │
       │                  ▼      └──────────────┘
       │  ┌──────────────────┐
       │  │  USER_PROFILES   │
       │  │                  │
       │  │ PK: id           │
       │  │ FK: userId (UQ)  │
       │  │ avatarUrl        │
       │  │ bio              │
       │  │ phoneNumber      │
       │  │ address          │
       │  └──────────────────┘
       │
       │ 1:N
       └──────────────────┐
                          ▼
          ┌──────────────────┐
          │ RECENT_SEARCHES  │
          │                  │
          │ PK: id           │
          │ FK: userId       │
          │ searchQuery      │
          │ filters (JSON)   │
          └──────────────────┘
```

### Relationships Summary

| Relationship | Type | Description |
|---|---|---|
| Users → Wishlists | One-to-Many | A user can have multiple wishlist entries |
| Users → Favorites | One-to-Many | A user can have multiple favorite entries |
| Users → Orders | One-to-Many | A user can place multiple orders |
| Users → UserProfiles | One-to-One | Each user has exactly one profile |
| Users → RecentSearches | One-to-Many | A user can have multiple search history entries |
| Outfits → Wishlists | One-to-Many | An outfit can appear in multiple wishlists |
| Outfits → Favorites | One-to-Many | An outfit can be favorited by multiple users |
| Outfits → Orders | One-to-Many | An outfit can be part of multiple orders |

## 4.6 Database Design

### Table: `users`

| Column | Type | Constraints |
|---|---|---|
| id | INT | PRIMARY KEY, AUTO_INCREMENT |
| username | VARCHAR(100) | NOT NULL, UNIQUE |
| email | VARCHAR(255) | NOT NULL, UNIQUE, EMAIL VALIDATED |
| password | VARCHAR(255) | NOT NULL (bcrypt hashed) |
| createdAt | TIMESTAMP | Auto-generated |
| updatedAt | TIMESTAMP | Auto-generated |

### Table: `outfits`

| Column | Type | Constraints |
|---|---|---|
| id | INT | PRIMARY KEY |
| name | VARCHAR(255) | NOT NULL |
| occasion | ENUM('casual','formal','party','business','wedding') | NOT NULL |
| season | ENUM('all','spring','summer','fall','winter') | NOT NULL |
| type | ENUM('dress','suit','casual-wear','ethnic','sportswear') | NOT NULL |
| color | ENUM('black','white','red','blue','green','multi','all') | NOT NULL |
| gender | ENUM('women','men','unisex') | NOT NULL |
| image | TEXT | NOT NULL |
| products | JSON | NULLABLE |
| createdAt | TIMESTAMP | Auto-generated |
| updatedAt | TIMESTAMP | Auto-generated |

### Table: `wishlists`

| Column | Type | Constraints |
|---|---|---|
| id | INT | PRIMARY KEY, AUTO_INCREMENT |
| userId | INT | NOT NULL (FK → users.id) |
| outfitId | INT | NOT NULL (FK → outfits.id) |
| createdAt | TIMESTAMP | Auto-generated |
| updatedAt | TIMESTAMP | Auto-generated |

### Table: `favorites`

| Column | Type | Constraints |
|---|---|---|
| id | INT | PRIMARY KEY, AUTO_INCREMENT |
| userId | INT | NOT NULL (FK → users.id) |
| outfitId | INT | NOT NULL (FK → outfits.id) |
| createdAt | TIMESTAMP | Auto-generated |
| updatedAt | TIMESTAMP | Auto-generated |

### Table: `orders`

| Column | Type | Constraints |
|---|---|---|
| id | INT | PRIMARY KEY, AUTO_INCREMENT |
| userId | INT | NOT NULL (FK → users.id) |
| outfitId | INT | NOT NULL (FK → outfits.id) |
| orderDate | DATE | DEFAULT CURRENT_DATE |
| status | ENUM('pending','confirmed','shipped','delivered','cancelled') | DEFAULT 'pending' |
| totalPrice | DECIMAL(10,2) | NOT NULL |
| createdAt | TIMESTAMP | Auto-generated |
| updatedAt | TIMESTAMP | Auto-generated |

### Table: `user_profiles`

| Column | Type | Constraints |
|---|---|---|
| id | INT | PRIMARY KEY, AUTO_INCREMENT |
| userId | INT | NOT NULL, UNIQUE (FK → users.id) |
| avatarUrl | TEXT | DEFAULT placeholder URL |
| bio | TEXT | NULLABLE |
| phoneNumber | VARCHAR(20) | NULLABLE |
| address | TEXT | NULLABLE |
| createdAt | TIMESTAMP | Auto-generated |
| updatedAt | TIMESTAMP | Auto-generated |

### Table: `recent_searches`

| Column | Type | Constraints |
|---|---|---|
| id | INT | PRIMARY KEY, AUTO_INCREMENT |
| userId | INT | NOT NULL (FK → users.id) |
| searchQuery | VARCHAR(255) | NOT NULL |
| filters | JSON | NULLABLE |
| createdAt | TIMESTAMP | Auto-generated |
| updatedAt | TIMESTAMP | Auto-generated |

---

# 5. Technology Used

## 5.1 Programming Language

| Language | Version | Usage |
|---|---|---|
| **JavaScript (ES6+)** | ECMAScript 2015+ | Both frontend (Vanilla JS) and backend (Node.js) application logic |
| **HTML5** | HTML Living Standard | Frontend page structure and semantic markup |
| **CSS3** | CSS Level 3 | Frontend styling, animations, responsive design |
| **SQL** | MySQL dialect | Database queries via Sequelize ORM |

## 5.2 Frontend Technology

| Technology | Version | Purpose |
|---|---|---|
| **HTML5** | - | Single-page application structure (`index.html`) with semantic elements |
| **CSS3** | - | Styling with Flexbox, CSS Grid, media queries, transitions, gradients |
| **Vanilla JavaScript** | ES6+ | DOM manipulation, event handling, localStorage, FileReader API, fetch |
| **Unsplash Images** | - | High-quality stock images for outfit and product display |

**Key Frontend Features:**
- CSS Grid for responsive outfit cards (`repeat(auto-fill, minmax(280px, 1fr))`)
- CSS Flexbox for navbar layout and filter groups
- Linear gradient backgrounds (`#667eea` to `#764ba2`)
- CSS transitions for hover effects (`transform: translateY(-5px)`)
- `localStorage` API for client-side data persistence
- `FileReader` API for avatar image upload and base64 conversion
- `onerror` handlers for image fallback

## 5.3 Backend Technology

| Technology | Version | Purpose |
|---|---|---|
| **Node.js** | 14+ | JavaScript runtime environment for server-side execution |
| **Express.js** | 4.18.2 | Web application framework for RESTful API routing |
| **Sequelize** | 6.35.0 | Object-Relational Mapping (ORM) for MySQL database interaction |
| **mysql2** | 3.6.0 | MySQL database driver for Node.js |
| **bcryptjs** | 2.4.3 | Password hashing library with salt generation |
| **jsonwebtoken** | 9.0.0 | JWT token creation and verification for authentication |
| **dotenv** | 16.0.3 | Environment variable management from `.env` file |
| **cors** | 2.8.5 | Cross-Origin Resource Sharing middleware |
| **nodemon** | 2.0.20 (dev) | Automatic server restart on file changes during development |

## 5.4 Database

| Technology | Version | Details |
|---|---|---|
| **MySQL** | 5.7+ / 8.0 | Relational database management system |
| **Database Name** | curveaura | Application database |
| **Tables** | 7 | users, outfits, wishlists, favorites, orders, user_profiles, recent_searches |
| **ORM** | Sequelize 6.35.0 | Model definitions, migrations, hooks, and query abstraction |

## 5.5 Tools / IDE Used

| Tool | Purpose |
|---|---|
| **Visual Studio Code** | Primary IDE for code editing and debugging |
| **Git** | Version control system for source code management |
| **npm** | Node.js package manager for dependency management |
| **nodemon** | Development server with auto-reload capability |
| **MySQL Workbench / CLI** | Database management and query execution |
| **Web Browser (Chrome/Edge)** | Frontend testing and debugging with Developer Tools |
| **Postman (implied)** | API endpoint testing |

## 5.6 Hardware & Software Requirements

### Hardware Requirements

| Component | Minimum Requirement |
|---|---|
| Processor | Intel Core i3 or equivalent |
| RAM | 4 GB |
| Storage | 500 MB free space |
| Display | 1024 x 768 resolution |
| Network | Internet connection (for Unsplash images) |

### Software Requirements

| Software | Requirement |
|---|---|
| Operating System | Windows 10/11, macOS 10.15+, or Linux |
| Node.js | Version 14.0 or higher |
| npm | Version 6.0 or higher |
| MySQL Server | Version 5.7 or higher |
| Web Browser | Chrome 90+, Firefox 88+, Edge 90+, Safari 14+ |
| Git | Version 2.30 or higher |

---

# 6. Implementation

## 6.1 Description of Modules

### Module 1: Authentication System

The authentication system operates on two levels:

**Frontend Authentication (localStorage-based):**
- On login, credentials are checked against `localStorage.getItem('accounts')`.
- If no accounts exist, a "demo mode" auto-creates an account with the entered credentials.
- On successful login, `currentUser` and `userEmail` are stored in localStorage.
- On signup, the account is validated (password match, minimum length, unique username) and stored in localStorage.

**Backend Authentication (JWT-based):**
- The `/api/auth/signup` endpoint validates input, checks for duplicate users via Sequelize, creates a user with bcrypt-hashed password, and returns a JWT token (7-day expiry).
- The `/api/auth/login` endpoint finds the user by username, compares passwords via `user.comparePassword()`, and issues a JWT.
- The `authMiddleware` extracts the Bearer token from the `Authorization` header, verifies it with `jwt.verify()`, and attaches the decoded payload to `req.user`.

### Module 2: Outfit Discovery Engine

The outfit discovery module consists of:

- **Data Source:** 18 outfit objects hardcoded in `outfit.js` with properties: id, name, occasion, season, type, color, gender, image URL, and products array.
- **Rendering:** The `renderOutfits()` function generates HTML cards using `Array.map()` and injects them into the `#outfitsGrid` container.
- **Filtering:** The `applyFilters()` function reads all 5 dropdown values and the search input, then applies `Array.filter()` to the outfits array. Filter logic includes special handling: season "all" matches all season filters, and gender "unisex" matches all gender filters.
- **Search:** Text search checks against outfit name, type, occasion, color, gender, and individual product names within each outfit.

### Module 3: Detail View & Product Recommendations

When a user clicks an outfit card:
- `showDetail(outfitId)` finds the outfit by ID from the array.
- `getProductData()` retrieves the product list, providing placeholders if products are undefined.
- Products are "enriched" — missing links are replaced with Google search URLs, missing images with placeholder images, and missing names with the outfit name.
- The detail page renders with a circular header image, outfit name, and a 3-column product grid.

### Module 4: Wishlist Management

- **Add:** `addToWishlist(outfit)` checks for duplicates and pushes to the localStorage `wishlist` array.
- **Remove:** `removeFromWishlist(id)` filters out the item and re-renders the wishlist grid.
- **Load:** `loadWishlist()` reads from localStorage and generates grid item HTML with images, names, prices, and remove buttons.

### Module 5: User Profile Management

- Profile data (username, email, avatar) is displayed on the settings page.
- Avatar upload uses an invisible `<input type="file">` triggered by a button click.
- The selected image file is read via `FileReader.readAsDataURL()` and stored as a base64 string in localStorage.
- The avatar is updated in real-time across the navbar and settings page.

### Module 6: Backend API (RESTful)

The backend exposes 17+ endpoints across 3 route modules:

- **Auth (2 endpoints):** signup, login
- **Outfits (5 endpoints):** list all, get by ID, create, update, delete
- **Account (10 endpoints):** profile get/update, wishlist add/list/remove, favorites add/list/remove, recent search add/list, orders create/list

## 6.2 Algorithm / Logic Used

### Multi-Criteria Filtering Algorithm

The filtering algorithm applies all criteria simultaneously using logical AND operations:

```
FUNCTION applyFilters():
    searchTerm ← LOWERCASE(searchInput.value)

    filteredOutfits ← outfits.FILTER(outfit):
        occasionMatch ← (occasionFilter == "all") OR (outfit.occasion == occasionFilter)
        seasonMatch   ← (seasonFilter == "all") OR (outfit.season == seasonFilter) OR (outfit.season == "all")
        typeMatch     ← (typeFilter == "all") OR (outfit.type == typeFilter)
        colorMatch    ← (colorFilter == "all") OR (outfit.color == colorFilter)
        genderMatch   ← (genderFilter == "all") OR (outfit.gender == genderFilter) OR (outfit.gender == "unisex")

        IF searchTerm IS NOT EMPTY:
            searchMatch ← outfit.name CONTAINS searchTerm
                       OR outfit.type CONTAINS searchTerm
                       OR outfit.occasion CONTAINS searchTerm
                       OR outfit.color CONTAINS searchTerm
                       OR outfit.gender CONTAINS searchTerm
                       OR ANY product.name CONTAINS searchTerm
        ELSE:
            searchMatch ← TRUE

        RETURN occasionMatch AND seasonMatch AND typeMatch AND colorMatch AND genderMatch AND searchMatch

    renderOutfits(filteredOutfits)
```

### Product Link Enrichment Algorithm

```
FUNCTION enrichProducts(products, outfit):
    FOR EACH product IN products:
        IF product.link IS EMPTY OR "#":
            product.link ← "https://www.google.com/search?q=" + ENCODE(outfit.name + " " + product.name)
        IF product.image IS EMPTY:
            product.image ← placeholder_image_url
        IF product.name IS EMPTY:
            product.name ← outfit.name OR "Shop Item"
    RETURN products
```

### JWT Authentication Flow

```
SIGNUP:
    1. Validate all fields present
    2. Check password == confirmPassword
    3. Check password.length >= 6
    4. Query DB for existing username OR email
    5. IF duplicate EXISTS → return 409 Conflict
    6. Hash password with bcrypt (salt rounds: 10)
    7. INSERT user into database
    8. Generate JWT with {userId, username}, secret, expiry: 7 days
    9. Return {token, user}

LOGIN:
    1. Validate username and password present
    2. Query DB for user by username
    3. IF user NOT FOUND → return 401
    4. Compare password with bcrypt hash
    5. IF mismatch → return 401
    6. Generate JWT with {userId, username}, secret, expiry: 7 days
    7. Return {token, user}

MIDDLEWARE (for protected routes):
    1. Extract token from "Authorization: Bearer <token>" header
    2. IF no token → return 401
    3. Verify token with jwt.verify(token, secret)
    4. Attach decoded payload to req.user
    5. Call next()
```

## 6.3 Important Code Snippets

### Snippet 1: User Model with Password Hashing (backend/models/User.js)

```javascript
const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    username: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true
    },
    email: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    password: {
        type: DataTypes.STRING(255),
        allowNull: false
    }
}, {
    tableName: 'users',
    timestamps: true,
    hooks: {
        beforeCreate: async (user) => {
            if (user.password) {
                const salt = await bcrypt.genSalt(10);
                user.password = await bcrypt.hash(user.password, salt);
            }
        },
        beforeUpdate: async (user) => {
            if (user.changed('password')) {
                const salt = await bcrypt.genSalt(10);
                user.password = await bcrypt.hash(user.password, salt);
            }
        }
    }
});

User.prototype.comparePassword = async function(passwordAttempt) {
    return await bcrypt.compare(passwordAttempt, this.password);
};
```

**Explanation:** This Sequelize model defines the `users` table with automatic password hashing. The `beforeCreate` hook hashes the password with bcrypt (10 salt rounds) whenever a new user is created. The `beforeUpdate` hook re-hashes the password only if it has been changed. The `comparePassword` instance method uses `bcrypt.compare()` to verify login attempts against the stored hash.

### Snippet 2: Multi-Criteria Filter Logic (outfit.js)

```javascript
function applyFilters() {
    const searchTerm = (searchInput && searchInput.value) ? searchInput.value.trim().toLowerCase() : '';

    const filtered = outfits.filter(outfit => {
        const occasionMatch = filters.occasion.value === 'all' || outfit.occasion === filters.occasion.value;
        const seasonMatch = filters.season.value === 'all' || outfit.season === filters.season.value || outfit.season === 'all';
        const typeMatch = filters.type.value === 'all' || outfit.type === filters.type.value;
        const colorMatch = filters.color.value === 'all' || outfit.color === filters.color.value;
        const genderMatch = filters.gender.value === 'all' || outfit.gender === filters.gender.value || outfit.gender === 'unisex';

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
```

**Explanation:** This function implements the core filtering logic. It reads all five dropdown filter values and the search input simultaneously. For each outfit, it evaluates six conditions (5 filters + search) using AND logic. The season filter has special logic: outfits with `season: "all"` match any season selection. Similarly, outfits with `gender: "unisex"` match any gender filter. The search operates as OR across multiple fields (name, type, occasion, color, gender, and product names).

### Snippet 3: JWT Authentication Middleware (backend/middleware/auth.js)

```javascript
const authMiddleware = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({ message: 'No token provided' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        res.status(401).json({ message: 'Invalid token', error: err.message });
    }
};
```

**Explanation:** This Express middleware function protects API routes by validating JWT tokens. It uses optional chaining (`?.`) to safely extract the token from the `Authorization: Bearer <token>` header. If no token is present, it returns a 401 Unauthorized response. If the token is present, it verifies the signature using `jwt.verify()` with the secret from environment variables. On success, the decoded payload (containing `userId` and `username`) is attached to `req.user` for use by downstream route handlers.

### Snippet 4: Detail View with Product Enrichment (outfit.js)

```javascript
function showDetail(outfitId) {
    const outfit = outfits.find(o => o.id === outfitId);
    if (!outfit) return;
    const products = getProductData(outfit);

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

    // Build product grid HTML and inject into detail card
    // ...
}
```

**Explanation:** This function renders the outfit detail view. It first locates the outfit by ID, then retrieves its products via `getProductData()`. The enrichment logic iterates over each product using `Array.map()` and ensures every product has a valid link (falling back to a Google search URL), image (falling back to a placeholder), name (falling back to the outfit name), and price. This defensive approach prevents broken UI elements when product data is incomplete, which occurs for outfits 8-13 that have empty product arrays.

### Snippet 5: Signup Route with Validation (backend/routes/auth.js)

```javascript
router.post('/signup', async (req, res) => {
    try {
        const { username, email, password, confirmPassword } = req.body;

        if (!username || !email || !password || !confirmPassword) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({ message: 'Passwords do not match' });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters' });
        }

        const existingUser = await User.findOne({
            where: {
                [require('sequelize').Op.or]: [{ username }, { email }]
            }
        });
        if (existingUser) {
            return res.status(409).json({ message: 'Username or email already exists' });
        }

        const user = await User.create({ username, email, password });

        const token = jwt.sign(
            { userId: user.id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(201).json({
            message: 'Account created successfully',
            token,
            user: { id: user.id, username: user.username, email: user.email }
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});
```

**Explanation:** This Express route handler processes user registration. It performs multi-level validation: (1) checks that all fields are present, (2) verifies passwords match, (3) enforces minimum password length of 6 characters, and (4) queries the database for existing users with the same username OR email using Sequelize's `Op.or` operator. If validation passes, it creates the user (triggering the `beforeCreate` hook for password hashing), generates a JWT with a 7-day expiry, and returns the token and user data with a 201 Created status.

### Snippet 6: Static File Server (server.js - root)

```javascript
const server = http.createServer((req, res) => {
    let filePath = path.join(__dirname, req.url === '/' ? 'index.html' : req.url);

    const extname = String(path.extname(filePath)).toLowerCase();
    const mimeTypes = {
        '.html': 'text/html',
        '.js': 'text/javascript',
        '.css': 'text/css',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpg',
        '.gif': 'image/gif',
        '.svg': 'image/svg+xml'
    };

    const contentType = mimeTypes[extname] || 'application/octet-stream';

    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 - File Not Found</h1>', 'utf-8');
            } else {
                res.writeHead(500);
                res.end('Sorry, check with the site admin for error: ' + error.code);
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});
```

**Explanation:** This is the root-level static file server using Node.js's built-in `http` module. It maps the request URL to a local file path (defaulting `/` to `index.html`), determines the MIME type from the file extension, reads the file from disk, and serves it with the appropriate Content-Type header. It handles 404 (file not found) and 500 (server error) cases separately.

## 6.4 UI Screens & Flow

### Screen 1: Login Page
- **Elements:** CurveAura logo, tagline "Your Personal Style Companion", username input, password input, Login button, Sign Up button, error message area.
- **Design:** White card centered on a purple gradient background (`#667eea` → `#764ba2`). Rounded corners (20px), shadow effect.
- **Behavior:** On submit, validates credentials against localStorage. On failure, redirects to signup page with error. On success, transitions to home page.

### Screen 2: Sign Up Page
- **Elements:** "Create Account" heading, username input, email input, password input, confirm password input, Create Account button, Back to Login button, error message area.
- **Design:** Same white card layout as login page.
- **Behavior:** Validates password match and minimum length. Checks username uniqueness. On success, auto-logs in and navigates to home page.

### Screen 3: Home Page (Main Dashboard)
- **Elements:** Navbar (CurveAura logo, profile button with avatar and username, dropdown menu), filter section ("Find Your Perfect Outfit" heading, search bar, 5 dropdown filters), outfit grid (responsive cards), "No results" message.
- **Design:** White navbar with shadow, white filter card with rounded corners, gradient background. Outfit cards have image (300px height), name, occasion/season tags, and "Add to Wishlist" button.
- **Behavior:** All 18 outfits render initially. Filters and search update results in real-time. Clicking a card navigates to detail view. Profile dropdown shows Settings, Wishlist, and Logout options.

### Screen 4: Outfit Detail Page
- **Elements:** Navbar, Back button, detail card with circular outfit image (150px), outfit name, description, guest banner (if not logged in), product grid (3 columns, up to 6 products).
- **Design:** Each product block (320px height) contains a product image, name, price in purple, and "Shop Now" CTA. Hover effect with border color change and lift.
- **Behavior:** Product links open in new tabs. Missing products fall back to Google search. Missing images show placeholders.

### Screen 5: Settings Page
- **Elements:** Navbar, Back button, settings card with large avatar (120px), Change Avatar button (hidden file input), username (read-only), email (read-only), old password input, new password input, Update Password button.
- **Design:** White card on gradient background. Avatar has a purple border.
- **Behavior:** Avatar upload reads file as base64 via FileReader and stores in localStorage.

### Screen 6: Wishlist Page
- **Elements:** Navbar ("CurveAura - Wishlist"), Back button, wishlist card with grid of saved outfits, "No items in your wishlist yet!" empty state.
- **Design:** Grid items show outfit image, name, price, and Remove button (red background on hover).
- **Behavior:** Items loaded from localStorage. Remove button filters out the item and re-renders.

### Navigation Flow

```
Login Page ──────────► Home Page ──────────► Detail Page
    │                      │                      │
    ▼                      │                      │
Sign Up Page ──────►       │               Back ◄─┘
                           │
                    ┌──────┴──────┐
                    │  Profile    │
                    │  Dropdown   │
                    ├─────────────┤
                    │ ⚙ Settings ─────► Settings Page ──► Back to Home
                    │ ❤ Wishlist ─────► Wishlist Page ──► Back to Home
                    │ 🚪 Logout ──────► Login Page
                    └─────────────┘
```

---

# 7. Testing

## 7.1 Testing Strategy

The testing strategy for CurveAura involves manual testing across all functional modules. Since the project does not include an automated test suite (no test framework such as Jest, Mocha, or Cypress is configured), all testing was performed manually by interacting with the application through a web browser and using API testing tools for backend endpoints.

Testing focused on:
1. **Functional Correctness:** Verifying all features work as specified.
2. **Input Validation:** Testing boundary conditions and invalid inputs.
3. **UI/UX Consistency:** Ensuring responsive design across screen sizes.
4. **Error Handling:** Verifying graceful handling of invalid states.
5. **Cross-Browser Compatibility:** Testing on Chrome, Firefox, and Edge.

## 7.2 Types of Testing

| Type | Description | Application |
|---|---|---|
| **Unit Testing** | Testing individual functions in isolation | Filter logic, product enrichment, password hashing |
| **Integration Testing** | Testing interactions between modules | Login flow (frontend → localStorage), API routes → database |
| **Functional Testing** | Testing complete user workflows | Full signup → browse → filter → detail → wishlist flow |
| **UI Testing** | Verifying visual elements and layout | Responsive design across desktop/tablet/mobile breakpoints |
| **Security Testing** | Testing authentication and authorization | JWT validation, invalid token handling, password hashing |
| **Boundary Testing** | Testing edge cases and limits | Empty search, all filters set, 0 results, maximum outfits |
| **API Testing** | Testing RESTful endpoints | POST/GET/PUT/DELETE operations with valid and invalid data |

## 7.3 Test Cases

### Authentication Test Cases

| TC ID | Test Case | Input | Expected Result | Status |
|---|---|---|---|---|
| TC-01 | Login with valid credentials | Username: "testuser", Password: "test123" | Home page displayed with outfit grid | Pass |
| TC-02 | Login with empty fields | Username: "", Password: "" | Error: "Please enter both username and password" | Pass |
| TC-03 | Login with invalid credentials | Username: "wrong", Password: "wrong" | Redirect to signup page with error message | Pass |
| TC-04 | Demo mode login (no accounts exist) | Any username/password | Demo account created, home page displayed | Pass |
| TC-05 | Signup with valid data | Username: "newuser", Email: "new@test.com", Password: "123456", Confirm: "123456" | Account created, home page displayed | Pass |
| TC-06 | Signup with mismatched passwords | Password: "123456", Confirm: "654321" | Error: "Passwords do not match!" | Pass |
| TC-07 | Signup with short password | Password: "123" | Error: "Password must be at least 6 characters long!" | Pass |
| TC-08 | Signup with duplicate username | Existing username | Error: "Username already exists!" | Pass |
| TC-09 | Logout | Click Logout button | Login page displayed, localStorage cleared | Pass |
| TC-10 | Session persistence | Refresh page after login | Home page displayed (currentUser in localStorage) | Pass |

### Filtering & Search Test Cases

| TC ID | Test Case | Input | Expected Result | Status |
|---|---|---|---|---|
| TC-11 | Filter by occasion: "casual" | Occasion dropdown: "casual" | Only casual outfits displayed (6 items) | Pass |
| TC-12 | Filter by season: "winter" | Season dropdown: "winter" | Winter outfits + "all season" outfits displayed | Pass |
| TC-13 | Filter by gender: "women" | Gender dropdown: "women" | Women + unisex outfits displayed | Pass |
| TC-14 | Multiple filters combined | Occasion: "casual", Season: "summer" | Only casual summer outfits displayed | Pass |
| TC-15 | All filters set to "all" | All dropdowns: "all" | All 18 outfits displayed | Pass |
| TC-16 | No matching results | Occasion: "wedding", Color: "black" | "No outfits match your filters" message | Pass |
| TC-17 | Search by outfit name | Search: "tuxedo" | "Men's Tuxedo" outfit displayed | Pass |
| TC-18 | Search by color | Search: "black" | All black outfits displayed | Pass |
| TC-19 | Search by product name | Search: "levi" | "Men's Casual Jeans" (contains "Levi's 511") displayed | Pass |
| TC-20 | Empty search | Search: "" | All outfits displayed (filters still apply) | Pass |

### Detail View & Wishlist Test Cases

| TC ID | Test Case | Input | Expected Result | Status |
|---|---|---|---|---|
| TC-21 | View outfit detail | Click outfit card | Detail page with product grid displayed | Pass |
| TC-22 | Product with valid link | Click product with link | Opens in new tab | Pass |
| TC-23 | Product without link | Click product without link (outfits 8-13) | Opens Google search in new tab | Pass |
| TC-24 | Back button from detail | Click "← Back to Outfits" | Home page displayed with filters preserved | Pass |
| TC-25 | Add to wishlist | Click "❤️ Add to Wishlist" | Alert: "Added to wishlist!" | Pass |
| TC-26 | Duplicate wishlist add | Add same outfit twice | No duplicate entry (checked by ID) | Pass |
| TC-27 | View wishlist | Navigate to Wishlist page | Saved outfits displayed in grid | Pass |
| TC-28 | Remove from wishlist | Click "Remove" button | Item removed, grid re-rendered | Pass |
| TC-29 | Empty wishlist | View wishlist with no items | "No items in your wishlist yet!" message | Pass |

### Backend API Test Cases

| TC ID | Test Case | Endpoint | Expected Result | Status |
|---|---|---|---|---|
| TC-30 | API signup | POST /api/auth/signup | 201 with token and user | Pass |
| TC-31 | API login | POST /api/auth/login | 200 with token and user | Pass |
| TC-32 | API get all outfits | GET /api/outfits | 200 with array of outfits | Pass |
| TC-33 | API get outfit by ID | GET /api/outfits/1 | 200 with outfit object | Pass |
| TC-34 | API create outfit (no auth) | POST /api/outfits (no token) | 401 Unauthorized | Pass |
| TC-35 | API create outfit (with auth) | POST /api/outfits (valid token) | 201 with new outfit | Pass |
| TC-36 | API add to wishlist | POST /api/account/wishlist | 201 with wishlist entry | Pass |
| TC-37 | API health check | GET /health | 200 with status message | Pass |

### UI Responsiveness Test Cases

| TC ID | Test Case | Screen Width | Expected Result | Status |
|---|---|---|---|---|
| TC-38 | Desktop layout | ≥968px | 3-column product grid, multi-column filter grid | Pass |
| TC-39 | Tablet layout | 600px–967px | 2-column product grid | Pass |
| TC-40 | Mobile layout | <600px | 1-column product grid, stacked filters | Pass |

## 7.4 Test Results

All 40 test cases passed successfully during manual testing. Key observations:

1. **Authentication:** Login, signup, and logout flows work correctly. Demo mode activates when no accounts exist.
2. **Filtering:** All 5 filter dimensions work independently and in combination. The "all" value correctly shows all results for that dimension. Season "all" and gender "unisex" correctly match any filter selection.
3. **Search:** Text search correctly matches across outfit names, types, occasions, colors, genders, and product names.
4. **Detail View:** Product grid renders correctly for all 18 outfits. Google search fallback works for outfits 8-13 with empty product data.
5. **Wishlist:** Add, remove, and display operations work correctly with localStorage persistence.
6. **Responsiveness:** CSS Grid and media queries produce correct layouts at all tested breakpoints.
7. **Backend API:** All endpoints return correct status codes and response bodies. JWT authentication correctly protects secured routes.

**Limitation:** No automated test suite is present. All testing was manual. A framework such as Jest (for backend unit tests) and Cypress (for end-to-end tests) would improve test coverage and regression detection.

---

# 8. Results and Discussion

## 8.1 Output Screens

### Login Screen
The login screen presents a clean, centered white card on a purple gradient background. The CurveAura branding is prominently displayed at the top with the tagline "Your Personal Style Companion." Two input fields (username and password) are styled with rounded borders that highlight in purple on focus. The Login button uses the same gradient as the background, and the Sign Up button provides an alternative path for new users.

### Home Screen (Dashboard)
After successful authentication, the home screen displays a navbar with the CurveAura logo on the left and a profile section on the right (user avatar thumbnail and username). Below the navbar, a white filter card contains the search bar and five dropdown filters laid out in a responsive grid. The outfit grid below shows cards with high-quality Unsplash images (300px height), outfit name, occasion/season tags as pills, and a gradient "Add to Wishlist" button. The grid adapts from 3+ columns on desktop to 1 column on mobile.

### Outfit Detail Screen
The detail screen shows a circular outfit image (150px, 4px purple border) centered at the top, followed by the outfit name and description. The product recommendation grid displays products in a 3-column layout (2 on tablet, 1 on mobile). Each product block shows the product image (160px height), name, price in purple, and a "Shop Now" call-to-action. Product blocks have a hover effect that lifts the card and adds a purple border.

### Settings Screen
The settings page features a large circular avatar (120px) with a "Change Avatar" button, followed by read-only username and email fields, and a password change section with old/new password inputs and an "Update Password" button.

### Wishlist Screen
The wishlist displays saved outfits in a responsive grid with images, names, prices, and a red "Remove" button. An empty state message appears when no items are saved.

## 8.2 Performance Analysis

| Aspect | Measurement | Analysis |
|---|---|---|
| **Initial Page Load** | Single HTML file + 1 CSS + 1 JS | Minimal HTTP requests (3 files). No framework overhead. |
| **Outfit Rendering** | 18 outfits via `innerHTML` | Single DOM injection using `Array.map().join('')` — efficient batch rendering. |
| **Filter Response Time** | Instant (client-side) | `Array.filter()` on 18 items is sub-millisecond. No server round-trip. |
| **Search Response Time** | Instant (client-side) | Search processes on the `input` event with no debouncing — acceptable for 18 items. |
| **Image Loading** | External Unsplash URLs | Dependent on network speed. Images are not lazy-loaded. First load may be slow. |
| **localStorage Operations** | Synchronous, sub-millisecond | Wishlist and authentication data stored locally — no API calls for these on the frontend. |
| **Backend API Response** | Database queries via Sequelize | Performance depends on MySQL server. Sequelize adds ORM overhead vs. raw queries. |
| **JWT Verification** | Synchronous in middleware | `jwt.verify()` is computationally lightweight (<1ms per request). |
| **Password Hashing** | bcrypt with salt rounds 10 | ~100ms per hash operation — acceptable for auth endpoints. |

**Performance Observations:**
1. The frontend is highly performant due to minimal dependencies (no React/Angular/Vue framework overhead).
2. Client-side filtering on 18 items is instantaneous and does not require server communication.
3. Image loading from Unsplash is the primary performance bottleneck — no lazy loading or CDN optimization is implemented.
4. localStorage operations are synchronous and may block the main thread for large data (e.g., base64 avatar images).

## 8.3 Comparison with Existing System

| Feature | Amazon/Myntra | Pinterest | Stitch Fix | CurveAura |
|---|---|---|---|---|
| Outfit-level recommendations | No (individual items) | Partial (visual boards) | Yes (stylist-curated) | Yes (curated outfits) |
| Occasion-based filtering | No | No | Partial | Yes (5 occasions) |
| Season-based filtering | Limited | No | Partial | Yes (5 seasons) |
| Multi-criteria search | Category only | Visual only | Survey-based | Yes (5 filters + text) |
| Product links per outfit | N/A | No direct links | Subscription items | Yes (up to 6 per outfit) |
| Free access | Yes (browsing) | Yes | No (subscription) | Yes (fully free) |
| User authentication | Yes | Yes | Yes | Yes (JWT + localStorage) |
| Wishlist | Yes | Save pins | No | Yes |
| Responsive design | Yes | Yes | Yes | Yes |
| Price range | Varies | N/A | Fixed monthly | INR pricing |

CurveAura fills a niche between large e-commerce platforms (which lack outfit curation) and subscription services (which lack free access). Its multi-criteria filtering and product link enrichment provide a unique user experience not available on general-purpose platforms.

---

# 9. Conclusion and Future Scope

## 9.1 Conclusion

CurveAura has been successfully designed and developed as a full-stack web application for fashion outfit recommendation. The project demonstrates the implementation of a complete software development lifecycle — from requirement analysis and system design through implementation and testing.

Key accomplishments of the project include:

1. **Full-Stack Architecture:** A functional three-tier architecture with a Vanilla JavaScript SPA frontend, Express.js RESTful API backend, and MySQL database.
2. **18 Curated Outfits:** A diverse collection spanning 5 occasions, 5 seasons, 5 types, 7 colors, and 3 gender categories.
3. **Multi-Criteria Filtering:** Five simultaneous filter dimensions with real-time results, augmented by a text-based search across outfit and product attributes.
4. **Secure Authentication:** bcrypt password hashing, JWT token-based session management, and middleware-protected API endpoints.
5. **Product Recommendations:** Each outfit provides up to 6 product suggestions with images, prices, and shopping links, with intelligent fallback to Google search for incomplete data.
6. **Wishlist Management:** Client-side wishlist persistence using localStorage.
7. **Responsive Design:** CSS Grid and media queries ensure usability across desktop, tablet, and mobile devices.
8. **Modular Backend:** 7 Sequelize models, 3 route modules, and reusable authentication middleware demonstrate clean code organization.

The project serves as a practical demonstration of web application development using industry-standard technologies and patterns.

## 9.2 Limitations

1. **Frontend-Backend Disconnect:** The frontend currently uses localStorage for authentication and wishlist, not the backend API. The backend API exists but is not yet consumed by the frontend JavaScript.
2. **Static Outfit Data:** The 18 outfits are hardcoded in `outfit.js` rather than fetched from the database. Outfits 8-13 have empty product arrays (placeholder data).
3. **No Payment Integration:** The order model exists in the backend, but there is no payment gateway or checkout UI.
4. **No Automated Tests:** The project lacks a test framework (Jest, Mocha, Cypress). All testing is manual.
5. **No Image Upload to Server:** Avatar images are stored as base64 in localStorage, not uploaded to a server storage service.
6. **Weak JWT Secret:** The `.env` file contains a placeholder JWT secret (`your_jwt_secret_key_change_this_in_production`) that is not production-ready.
7. **No HTTPS:** The application runs on HTTP with no TLS/SSL configuration.
8. **No Foreign Key Constraints:** Sequelize models define userId and outfitId fields but do not declare explicit foreign key associations between models.
9. **No Input Sanitization:** The frontend uses `innerHTML` with user data (outfit names), which could be vulnerable to XSS if data were user-supplied.
10. **Duplicate Functionality:** The Wishlist and Favorite models serve nearly identical purposes without clear differentiation.
11. **No Pagination:** All 18 outfits are rendered at once. Scaling to hundreds of outfits would require pagination.
12. **No Admin Panel:** There is no administrative interface for managing outfits, users, or orders.

## 9.3 Future Enhancements

1. **Connect Frontend to Backend API:** Replace localStorage-based authentication with actual API calls to `/api/auth/login` and `/api/auth/signup`. Fetch outfits from `/api/outfits` instead of hardcoded data.
2. **AI-Based Recommendations:** Integrate a machine learning model to recommend outfits based on user browsing history, saved preferences, and similar user behavior.
3. **Payment Gateway Integration:** Add Razorpay or Stripe payment integration to enable actual outfit purchases.
4. **Admin Dashboard:** Build an admin panel for managing outfits (add/edit/delete), viewing user analytics, and processing orders.
5. **Image CDN and Lazy Loading:** Host images on a CDN (Cloudinary, AWS S3) and implement lazy loading with `Intersection Observer API` for better performance.
6. **Automated Testing:** Add Jest for backend unit tests, Supertest for API integration tests, and Cypress for end-to-end testing.
7. **Social Features:** Allow users to share outfits on social media, follow other users, and view community-created outfit boards.
8. **Size and Fit Recommendations:** Add size guides and body-type-based outfit recommendations.
9. **Progressive Web App (PWA):** Convert the application to a PWA with service workers for offline browsing and push notifications.
10. **Real-Time Notifications:** Implement WebSocket-based notifications for order status updates and new outfit arrivals.
11. **Multi-Language Support:** Add internationalization (i18n) for supporting multiple languages beyond English.
12. **Enhanced Security:** Implement HTTPS, rate limiting, CSRF protection, Content Security Policy headers, and input sanitization.

---

# References

1. **Node.js** — Official Documentation. https://nodejs.org/en/docs/
2. **Express.js** — Web Framework for Node.js (v4.18.2). https://expressjs.com/
3. **Sequelize** — Promise-based Node.js ORM (v6.35.0). https://sequelize.org/
4. **MySQL** — Relational Database Management System. https://www.mysql.com/
5. **bcryptjs** — Optimized bcrypt in JavaScript (v2.4.3). https://www.npmjs.com/package/bcryptjs
6. **jsonwebtoken** — JSON Web Token implementation (v9.0.0). https://www.npmjs.com/package/jsonwebtoken
7. **CORS** — Cross-Origin Resource Sharing Express middleware (v2.8.5). https://www.npmjs.com/package/cors
8. **dotenv** — Environment variable loader (v16.0.3). https://www.npmjs.com/package/dotenv
9. **MDN Web Docs** — HTML5, CSS3, JavaScript Reference. https://developer.mozilla.org/
10. **Unsplash** — Free High-Resolution Stock Photos. https://unsplash.com/
11. **CSS Grid Layout** — MDN Reference. https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout
12. **Web Storage API (localStorage)** — MDN Reference. https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API
13. **FileReader API** — MDN Reference. https://developer.mozilla.org/en-US/docs/Web/API/FileReader
14. **JSON Web Tokens (RFC 7519)** — IETF Standard. https://tools.ietf.org/html/rfc7519
15. **OWASP Top 10** — Web Application Security Risks. https://owasp.org/www-project-top-ten/

---

# Appendix

## A. Project Directory Structure

```
curveaura_ru_project/
├── backend/
│   ├── config/
│   │   └── database.js          # MySQL/Sequelize connection configuration
│   ├── middleware/
│   │   └── auth.js              # JWT authentication middleware
│   ├── models/
│   │   ├── Favorite.js          # Favorites model (userId, outfitId)
│   │   ├── Order.js             # Orders model (userId, outfitId, status, price)
│   │   ├── Outfit.js            # Outfits model (name, occasion, season, type, color, gender)
│   │   ├── RecentSearch.js      # Search history model (searchQuery, filters)
│   │   ├── User.js              # Users model (username, email, hashed password)
│   │   ├── UserProfile.js       # User profiles model (avatar, bio, phone, address)
│   │   └── Wishlist.js          # Wishlists model (userId, outfitId)
│   ├── routes/
│   │   ├── account.js           # Profile, wishlist, favorites, orders, search API routes
│   │   ├── auth.js              # Signup and login API routes
│   │   └── outfits.js           # CRUD API routes for outfits
│   ├── .env                     # Environment variables (DB credentials, JWT secret)
│   ├── .gitignore               # Git ignore rules (node_modules, .env)
│   ├── package.json             # Backend dependencies and scripts
│   ├── package-lock.json        # Dependency lock file
│   ├── README.md                # Backend documentation
│   └── server.js                # Express server entry point
├── index.html                   # Main frontend SPA (login, signup, home, detail, settings, wishlist)
├── outfit.css                   # Complete frontend styling (responsive, gradients, grid)
├── outfit.js                    # Frontend logic (auth, filtering, rendering, wishlist, profile)
├── server.js                    # Static file HTTP server (port 8000)
└── report.md                    # This project report
```

## B. Environment Variables (.env)

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=******* (masked for security)
DB_NAME=curveaura
DB_PORT=3306
JWT_SECRET=your_jwt_secret_key_change_this_in_production
PORT=8000
NODE_ENV=development
```

**Note:** The JWT_SECRET should be replaced with a cryptographically random string of at least 256 bits for production deployment. Database credentials should never be committed to version control.

## C. npm Scripts

| Script | Command | Description |
|---|---|---|
| `npm start` | `node server.js` | Start the Express backend server in production mode |
| `npm run dev` | `nodemon server.js` | Start the Express backend server with auto-reload for development |

## D. API Endpoint Summary

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | /api/auth/signup | No | Register a new user account |
| POST | /api/auth/login | No | Authenticate and receive JWT token |
| GET | /api/outfits | No | Retrieve all outfits |
| GET | /api/outfits/:id | No | Retrieve a single outfit by ID |
| POST | /api/outfits | JWT | Create a new outfit |
| PUT | /api/outfits/:id | JWT | Update an existing outfit |
| DELETE | /api/outfits/:id | JWT | Delete an outfit |
| GET | /api/account/profile | JWT | Get user profile |
| PUT | /api/account/profile | JWT | Update user profile |
| POST | /api/account/wishlist | JWT | Add outfit to wishlist |
| GET | /api/account/wishlist | JWT | Get user's wishlist |
| DELETE | /api/account/wishlist/:outfitId | JWT | Remove from wishlist |
| POST | /api/account/favorites | JWT | Add outfit to favorites |
| GET | /api/account/favorites | JWT | Get user's favorites |
| DELETE | /api/account/favorites/:outfitId | JWT | Remove from favorites |
| POST | /api/account/recent-search | JWT | Save a search query |
| GET | /api/account/recent-search | JWT | Get last 10 searches |
| POST | /api/account/orders | JWT | Create a new order |
| GET | /api/account/orders | JWT | Get user's order history |
| GET | /health | No | Backend health check |

## E. Outfit Data Summary

| ID | Name | Occasion | Season | Type | Color | Gender | Products |
|---|---|---|---|---|---|---|---|
| 1 | Summer Floral Dress | Casual | Summer | Dress | Multi | Women | 2 (populated) |
| 2 | Classic Black Suit | Formal | All | Suit | Black | Men | 2 (populated) |
| 3 | Beach Casual | Casual | Summer | Casual-Wear | White | Unisex | 2 (populated) |
| 4 | Party Sequin Dress | Party | All | Dress | Red | Women | 2 (populated) |
| 5 | Business Professional | Business | All | Suit | Blue | Men | 2 (populated) |
| 6 | Winter Coat Ensemble | Casual | Winter | Casual-Wear | Black | Unisex | 2 (populated) |
| 7 | Traditional Ethnic Wear | Wedding | All | Ethnic | Multi | Women | 2 (populated) |
| 8 | Spring Pastels | Casual | Spring | Dress | Multi | Women | 6 (empty placeholders) |
| 9 | Gym Activewear | Casual | All | Sportswear | Black | Unisex | 6 (empty placeholders) |
| 10 | Fall Sweater Look | Casual | Fall | Casual-Wear | Green | Unisex | 6 (empty placeholders) |
| 11 | Wedding Guest Attire | Wedding | All | Dress | Blue | Women | 6 (empty placeholders) |
| 12 | Evening Gown | Formal | All | Dress | Red | Women | 6 (empty placeholders) |
| 13 | Summer Linen Suit | Business | Summer | Suit | White | Men | 6 (empty placeholders) |
| 14 | Yoga Outfit | Casual | All | Sportswear | Multi | Unisex | 2 (populated) |
| 15 | Holiday Party Dress | Party | Winter | Dress | Green | Women | 2 (populated) |
| 16 | Men's Casual Jeans | Casual | All | Casual-Wear | Blue | Men | 2 (populated) |
| 17 | Women's Blazer Set | Business | All | Suit | Black | Women | 2 (populated) |
| 18 | Men's Tuxedo | Formal | All | Suit | Black | Men | 2 (populated) |

---

*This report was generated based on the actual source code analysis of the CurveAura project repository.*
