import React from 'react';
import { Link } from 'react-router-dom';

export const SignIn=()=> {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Amazon Logo */}
        <div className="text-center mb-4">
          <span className="text-4xl font-bold text-[#131921]">Amazon</span>
        </div>

        {/* Sign-In Form Container */}
        <div className="bg-white p-8 border border-gray-200 rounded-lg shadow-sm">
          <h2 className="text-2xl font-semibold mb-5">Sign in</h2>
          
          {/* Email/Phone Input */}
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email or mobile phone number
            </label>
            <input
              type="text"
              id="email"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F3A847] text-gray-900"
              placeholder="Enter your email or phone"
            />
          </div>

          {/* Password Input */}
          <div className="mb-4">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F3A847] text-gray-900"
              placeholder="Enter your password"
            />
            <Link to="#" className="text-xs text-blue-600 hover:underline mt-2 block">
              Forgot password?
            </Link>
          </div>

          {/* Sign-In Button */}
          <button
            className="w-full bg-[#F3A847] text-black font-medium py-2 rounded-md hover:bg-[#e89b30] transition-colors"
          >
            Sign in
          </button>

          {/* Terms and Conditions */}
          <p className="text-xs text-gray-500 mt-4">
            By signing in, you agree to Amazon's{' '}
            <Link to="#" className="text-blue-600 hover:underline">
              Conditions of Use
            </Link>{' '}
            and{' '}
            <Link to="#" className="text-blue-600 hover:underline">
              Privacy Notice
            </Link>.
          </p>
        </div>

        {/* New to Amazon Section */}
        <div className="text-center mt-6">
          <div className="relative mb-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <span className="relative bg-gray-100 px-2 text-sm text-gray-500">
              New to Amazon?
            </span>
          </div>
          <Link
            to="/signup"
            className="block w-full bg-white border border-gray-300 text-gray-800 font-medium py-2 rounded-md hover:bg-gray-50 transition-colors text-center"
          >
            Create your Amazon account
          </Link>
        </div>
      </div>
    </div>
  );
}