import React from 'react';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="flex bg-white rounded-2xl shadow-lg w-full max-w-5xl p-6">
        {/* Left Side - Form (50% width, increased min height) */}
        <div className="w-full md:w-1/2 p-6 min-h-[500px]">
          <h2 className="text-2xl font-bold mb-6">Login</h2>

          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                placeholder="john.doe@gmail.com"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="************"
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <span className="absolute right-3 top-2.5 cursor-pointer">
                  🔒
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="inline-flex items-center">
                <input type="checkbox" className="form-checkbox" />
                <span className="ml-2">Remember me</span>
              </label>
              <a href="#" className="text-red-400 hover:underline">
                Forgot Password
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700"
            >
              Login
            </button>

            <p className="text-center text-sm mt-4">
              Don’t have an account?{' '}
              <a href="#" className="text-red-500 font-medium hover:underline">
                Sign up
              </a>
            </p>
          </form>
        </div>

        {/* Right Side - Image (50% width, increased min height) */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-gray-50 min-h-[500px]">
          <img
            src="/img/Apotek.jpeg" // Replace with actual image path or URL
            alt="Secure Login"
            className="w-full h-auto max-w-3xl"
          />
        </div>
      </div>
    </div>
  );
}
