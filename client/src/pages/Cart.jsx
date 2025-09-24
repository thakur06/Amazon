import React from 'react';
import { Link } from 'react-router-dom';

export const Cart=()=> {
  // Placeholder cart items (replace with state management in a real app)
  const cartItems = [
    {
      id: 1,
      name: 'Sample Product 1',
      price: 29.99,
      quantity: 2,
      image: 'https://via.placeholder.com/100',
    },
    {
      id: 2,
      name: 'Sample Product 2',
      price: 49.99,
      quantity: 1,
      image: 'https://via.placeholder.com/100',
    },
  ];

  // Calculate subtotal
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);

  return (
    <div className="bg-gray-100 min-h-screen p-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4">
        {/* Cart Items Section */}
        <div className="flex-grow bg-white p-6 rounded-md shadow-md">
          <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>
          {cartItems.length === 0 ? (
            <p className="text-gray-600">Your cart is empty.</p>
          ) : (
            <div>
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center border-b py-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover mr-4"
                  />
                  <div className="flex-grow">
                    <h2 className="text-lg font-semibold">{item.name}</h2>
                    <p className="text-green-600 font-bold">${item.price.toFixed(2)}</p>
                    <div className="flex items-center mt-2">
                      <span className="mr-2">Qty:</span>
                      <select
                        className="border rounded p-1"
                        defaultValue={item.quantity}
                      >
                        {[1, 2, 3, 4, 5].map((num) => (
                          <option key={num} value={num}>{num}</option>
                        ))}
                      </select>
                      <button className="text-blue-600 ml-4 hover:underline">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="text-right mt-4">
            <p className="text-lg font-semibold">
              Subtotal ({cartItems.length} items): ${subtotal}
            </p>
          </div>
        </div>

        {/* Summary Sidebar */}
        <div className="w-full md:w-80 bg-white p-6 rounded-md shadow-md">
          <h2 className="text-lg font-semibold mb-4">
            Subtotal ({cartItems.length} items): ${subtotal}
          </h2>
          <Link
            to="/checkout"
            className="block w-full bg-[#F3A847] text-center text-black font-semibold py-2 rounded-md hover:bg-[#e89b30]"
          >
            Proceed to checkout
          </Link>
        </div>
      </div>
    </div>
  );
}