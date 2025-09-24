import React from 'react';
import { Link } from 'react-router-dom';

// Sample JSON data (in a real app, fetch from an API or import from a file)
const homeData = {
  "banners": [
    {
      "id": 1,
      "image": "https://images.unsplash.com/photo-1516321318423-ffd991f4b1a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400&q=80",
      "title": "Shop the Latest Electronics",
      "link": "/products/electronics"
    },
    {
      "id": 2,
      "image": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400&q=80",
      "title": "Discover Fall Fashion",
      "link": "/products/fashion"
    },
    {
      "id": 3,
      "image": "https://images.unsplash.com/photo-1556905055-8f933c215d3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400&q=80",
      "title": "Home Essentials Sale",
      "link": "/products/home"
    }
  ],
  "categories": [
    { "id": 1, "name": "Electronics", "link": "/products/electronics" },
    { "id": 2, "name": "Fashion", "link": "/products/fashion" },
    { "id": 3, "name": "Home & Kitchen", "link": "/products/home" },
    { "id": 4, "name": "Books", "link": "/products/books" },
    { "id": 5, "name": "Sports & Outdoors", "link": "/products/sports" }
  ],
  "featuredProducts": [
    {
      "id": 1,
      "name": "Wireless Headphones",
      "price": 59.99,
      "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80",
      "rating": 4.5,
      "reviews": 1200
    },
    {
      "id": 2,
      "name": "Smartphone 12 Pro",
      "price": 799.99,
      "image": "https://images.unsplash.com/photo-1511707171634-5f897d97b6a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80",
      "rating": 4.7,
      "reviews": 850
    },
    {
      "id": 3,
      "name": "Non-Stick Cookware Set",
      "price": 89.99,
      "image": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80",
      "rating": 4.3,
      "reviews": 600
    },
    {
      "id": 4,
      "name": "Running Shoes",
      "price": 49.99,
      "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200&q=80",
      "rating": 4.4,
      "reviews": 950
    }
  ]
};

export const Home=()=> {
  return (
    <div className="bg-gray-100 min-h-screen p-4">
      <div className="max-w-7xl mx-auto">
        {/* Promotional Banner */}
        <div className="mb-6">
          <Link to={homeData.banners[0].link}>
            <img
              src={homeData.banners[0].image}
              alt={homeData.banners[0].title}
              className="w-full h-64 object-cover rounded-md"
            />
          </Link>
        </div>

        {/* Categories */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-4">Shop by Category</h2>
          <div className="flex flex-wrap gap-4">
            {homeData.categories.map((category) => (
              <Link
                key={category.id}
                to={category.link}
                className="bg-white p-4 rounded-md shadow-md text-center w-40 hover:bg-gray-50"
              >
                <span className="text-sm font-medium">{category.name}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Featured Products */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {homeData.featuredProducts.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="bg-white p-4 rounded-md shadow-md hover:shadow-lg transition-shadow"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-40 object-cover mb-2 rounded"
                />
                <h3 className="text-sm font-semibold mb-1">{product.name}</h3>
                <p className="text-green-600 font-bold">${product.price.toFixed(2)}</p>
                <div className="flex items-center">
                  <span className="text-yellow-400">{'★'.repeat(Math.floor(product.rating))}</span>
                  <span className="text-gray-500 text-xs ml-1">({product.reviews})</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}