// App.js
import React, { useState } from 'react';
import './ShopStyles.css';

const DUMMY_PRODUCTS = [
  { id: 1, name: "Premium Wireless Headphones", price: 2999, category: "Electronics", brand: "Sony", rating: 4.5, image: "🎧", isDeal: true, originalPrice: 4999 },
  { id: 2, name: "Cotton Casual T-Shirt", price: 799, category: "Clothing", brand: "Nike", rating: 4.2, image: "👕", isDeal: false },
  { id: 3, name: "Smart Watch Pro", price: 5999, category: "Electronics", brand: "Apple", rating: 4.8, image: "⌚", isDeal: true, originalPrice: 8999 },
  { id: 4, name: "Leather Office Bag", price: 2499, category: "Accessories", brand: "Michael Kors", rating: 4.3, image: "👜", isDeal: false },
  { id: 5, name: "Noise Cancelling Earbuds", price: 3999, category: "Electronics", brand: "Bose", rating: 4.7, image: "🎵", isDeal: true, originalPrice: 6999 },
  { id: 6, name: "Men's Denim Jeans", price: 1899, category: "Clothing", brand: "Levi's", rating: 4.4, image: "👖", isDeal: false },
  { id: 7, name: "Stainless Steel Water Bottle", price: 499, category: "Accessories", brand: "Milton", rating: 4.1, image: "💧", isDeal: false },
  { id: 8, name: "Gaming Mouse", price: 1499, category: "Electronics", brand: "Logitech", rating: 4.6, image: "🖱️", isDeal: true, originalPrice: 2499 },
  { id: 9, name: "Women's Running Shoes", price: 3299, category: "Clothing", brand: "Adidas", rating: 4.5, image: "👟", isDeal: false },
  { id: 10, name: "Backpack Laptop Bag", price: 1999, category: "Accessories", brand: "Skybags", rating: 4.0, image: "🎒", isDeal: false },
  { id: 11, name: "4K Action Camera", price: 12999, category: "Electronics", brand: "GoPro", rating: 4.9, image: "📷", isDeal: true, originalPrice: 18999 },
  { id: 12, name: "Sunglasses UV Protection", price: 1299, category: "Accessories", brand: "Ray-Ban", rating: 4.3, image: "🕶️", isDeal: false },
  { id: 13, name: "Gaming Keyboard RGB", price: 3499, category: "Electronics", brand: "Corsair", rating: 4.7, image: "⌨️", isDeal: true, originalPrice: 4999 },
  { id: 14, name: "Winter Hoodie", price: 2199, category: "Clothing", brand: "Puma", rating: 4.4, image: "🧥", isDeal: false },
  { id: 15, name: "Smartphone Stand", price: 399, category: "Accessories", brand: "Generic", rating: 4.0, image: "📱", isDeal: false },
  { id: 16, name: "Bluetooth Speaker", price: 4599, category: "Electronics", brand: "JBL", rating: 4.6, image: "🔊", isDeal: true, originalPrice: 6999 },
  { id: 17, name: "Yoga Mat", price: 1299, category: "Accessories", brand: "Decathlon", rating: 4.3, image: "🧘", isDeal: false },
  { id: 18, name: "Denim Jacket", price: 3999, category: "Clothing", brand: "Zara", rating: 4.5, image: "🧥", isDeal: false },
  { id: 19, name: "Wireless Mouse", price: 899, category: "Electronics", brand: "Dell", rating: 4.2, image: "🖱️", isDeal: false },
  { id: 20, name: "Travel Duffel Bag", price: 2799, category: "Accessories", brand: "American Tourister", rating: 4.4, image: "🧳", isDeal: true, originalPrice: 3999 }
];

const PRODUCTS_PER_PAGE = 8;

const ShopPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState(15000);
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [showDealsOnly, setShowDealsOnly] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // Get unique categories and brands
  const categories = ["All", ...new Set(DUMMY_PRODUCTS.map(p => p.category))];
  const brands = ["All", ...new Set(DUMMY_PRODUCTS.map(p => p.brand))];

  // Filter and sort products
  let filteredProducts = DUMMY_PRODUCTS.filter(product => {
    const matchCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchBrand = selectedBrand === "All" || product.brand === selectedBrand;
    const matchPrice = product.price <= priceRange;
    const matchDeal = showDealsOnly ? product.isDeal : true;
    return matchCategory && matchBrand && matchPrice && matchDeal;
  });

  // Sorting logic
  if (sortBy === "priceLowHigh") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "priceHighLow") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  // Pagination logic
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + PRODUCTS_PER_PAGE);

  // Reset to page 1 when filters change
  const handleFilterChange = (filterSetter, value) => {
    filterSetter(value);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSelectedCategory("All");
    setPriceRange(15000);
    setSelectedBrand("All");
    setShowDealsOnly(false);
    setSortBy("default");
    setCurrentPage(1);
  };

  // Generate page numbers
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    return pages;
  };

  return (
    <div className="shopifyContainer">
      {/* Hero Section */}
      <section className="heroVortexSection">
        <div className="heroOverlayGradient"></div>
        <div className="heroContentBlock">
          <h1 className="heroMainTitle">Summer Mega Sale</h1>
          <p className="heroSubText">Up to 70% off on trending styles | Free shipping on orders above ₹999</p>
          <button className="heroCtaButton">Shop Now →</button>
        </div>
        <div className="heroStatsRow">
          <div className="heroStatItem"><span className="statNumber">2K+</span><span>Happy Customers</span></div>
          <div className="heroStatItem"><span className="statNumber">500+</span><span>Premium Products</span></div>
          <div className="heroStatItem"><span className="statNumber">24/7</span><span>Quick Support</span></div>
        </div>
      </section>

      {/* Deals Banners Row (Top) */}
      <div className="dealStripBanners">
        <div className="dealBannerCard flashDeal">
          <div className="dealEmoji">⚡</div>
          <div className="dealTextGroup">
            <h4>Flash Sale</h4>
            <p>Extra 20% off on Electronics</p>
          </div>
          <span className="dealBadge">Limited Time</span>
        </div>
        <div className="dealBannerCard memberDeal">
          <div className="dealEmoji">👑</div>
          <div className="dealTextGroup">
            <h4>Member Exclusive</h4>
            <p>Free shipping + ₹500 voucher</p>
          </div>
          <span className="dealBadge">Join Now</span>
        </div>
        <div className="dealBannerCard comboDeal">
          <div className="dealEmoji">🎁</div>
          <div className="dealTextGroup">
            <h4>Combo Offers</h4>
            <p>Buy 2 Get 10% off</p>
          </div>
          <span className="dealBadge">Shop Combos</span>
        </div>
      </div>

      <div className="shopLayoutGrid">
        {/* Sidebar for Filteration */}
        <aside className="filterSidebarPanel">
          <div className="filterSectionHeader">
            <h3>Filters</h3>
            <button className="resetFiltersBtn" onClick={handleResetFilters}>
              Reset All
            </button>
          </div>

          {/* Category Filter */}
          <div className="filterGroup">
            <h4>📂 Category</h4>
            <div className="filterOptionsList">
              {categories.map(cat => (
                <label key={cat} className="filterLabelItem">
                  <input
                    type="radio"
                    name="category"
                    value={cat}
                    checked={selectedCategory === cat}
                    onChange={() => handleFilterChange(setSelectedCategory, cat)}
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Brand Filter */}
          <div className="filterGroup">
            <h4>🏷️ Brand</h4>
            <div className="filterOptionsList">
              {brands.map(brand => (
                <label key={brand} className="filterLabelItem">
                  <input
                    type="radio"
                    name="brand"
                    value={brand}
                    checked={selectedBrand === brand}
                    onChange={() => handleFilterChange(setSelectedBrand, brand)}
                  />
                  <span>{brand}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="filterGroup">
            <h4>💰 Max Price: ₹{priceRange}</h4>
            <input
              type="range"
              min="0"
              max="15000"
              step="500"
              value={priceRange}
              onChange={(e) => handleFilterChange(setPriceRange, Number(e.target.value))}
              className="priceSliderCustom"
            />
            <div className="priceRangeMarks">
              <span>₹0</span>
              <span>₹5k</span>
              <span>₹10k</span>
              <span>₹15k+</span>
            </div>
          </div>

          {/* Deals only Toggle */}
          <div className="filterGroup">
            <label className="toggleDealsLabel">
              <input
                type="checkbox"
                checked={showDealsOnly}
                onChange={() => handleFilterChange(setShowDealsOnly, !showDealsOnly)}
              />
              <span>🔥 Show Deals Only</span>
            </label>
          </div>

          {/* Sort By Dropdown */}
          <div className="filterGroup">
            <h4>Sort By</h4>
            <select 
              className="sortSelectBox"
              value={sortBy}
              onChange={(e) => handleFilterChange(setSortBy, e.target.value)}
            >
              <option value="default">Default</option>
              <option value="priceLowHigh">Price: Low to High</option>
              <option value="priceHighLow">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </aside>

        {/* Main Product Area */}
        <main className="productsMainZone">
          {/* Center Banner */}
          <div className="centerBannerElite">
            <div className="centerBannerContent">
              <span className="centerTagline">✨ Center Stage Deal ✨</span>
              <h2>Mid-Week Madness</h2>
              <p>Extra 15% off on orders above ₹1999 | Code: CENTER15</p>
              <button className="centerBannerBtn">Grab Deal</button>
            </div>
            <div className="centerBannerEmoji">🎯</div>
          </div>

          {/* Product Count and Result Info */}
          <div className="productResultBar">
            <span className="productCountInfo">
              Showing {paginatedProducts.length} of {filteredProducts.length} products
              {totalPages > 1 && ` (Page ${currentPage} of ${totalPages})`}
            </span>
            {showDealsOnly && <span className="dealsActiveBadge">🔥 Deal mode active</span>}
          </div>

          {/* Products Grid */}
          <div className="productsGridContainer">
            {paginatedProducts.length > 0 ? (
              paginatedProducts.map(product => (
                <div key={product.id} className="productCardModern">
                  {product.isDeal && <div className="dealRibbon">SALE</div>}
                  <div className="productImageEmoji">{product.image}</div>
                  <div className="productDetailsPanel">
                    <h3 className="productNameTitle">{product.name}</h3>
                    <p className="productCategoryMeta">{product.category} • {product.brand}</p>
                    <div className="priceRatingRow">
                      <div className="priceWrapper">
                        <span className="currentPrice">₹{product.price}</span>
                        {product.originalPrice && (
                          <span className="oldPriceStrike">₹{product.originalPrice}</span>
                        )}
                      </div>
                      <div className="ratingStars">
                        <span>⭐</span> {product.rating}
                      </div>
                    </div>
                    <button className="addToCartQuickBtn">Add to Cart</button>
                  </div>
                </div>
              ))
            ) : (
              <div className="emptyProductsMessage">
                <span>😢 No products match your filters. Try resetting!</span>
              </div>
            )}
          </div>

          {/* Pagination Component */}
          {totalPages > 1 && (
            <div className="paginationWrapper">
              <button
                className="pageNavButton"
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                ← Previous
              </button>
              
              <div className="pageNumbersContainer">
                {getPageNumbers().map((pageNum, idx) => (
                  <button
                    key={idx}
                    className={`pageNumberButton ${currentPage === pageNum ? 'activePage' : ''} ${pageNum === '...' ? 'dotsButton' : ''}`}
                    onClick={() => typeof pageNum === 'number' && setCurrentPage(pageNum)}
                    disabled={pageNum === '...'}
                  >
                    {pageNum}
                  </button>
                ))}
              </div>
              
              <button
                className="pageNavButton"
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
              >
                Next →
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Footer Deals Banner (Bottom extra) */}
      <div className="bottomDealsPromo">
        <div className="bottomPromoText">
          🚚 <strong>Free Delivery</strong> on orders above ₹1499 | <strong>No Cost EMI</strong> available on select products
        </div>
      </div>
    </div>
  );
};

export default ShopPage;