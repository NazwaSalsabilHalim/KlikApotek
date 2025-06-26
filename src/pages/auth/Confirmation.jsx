import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function WaitingForConfirmation() {
  const navigate = useNavigate();

  // Function to redirect to login if the user clicks the "Go to Login" button
  const handleGoToLogin = () => {
    navigate('/LoginGuest'); // Redirect to login page
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="flex bg-white rounded-2xl shadow-lg w-full max-w-5xl p-6">
        {/* Left Side - Message */}
        <div className="w-full md:w-1/2 p-6 min-h-[500px] flex flex-col items-center justify-center">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Thank you for signing up!
          </h2>
          <p className="text-sm text-center mb-6">
            Please check your email to confirm your registration. Once your email is confirmed, you will be able to log in and access the application.
          </p>

          {/* Button to redirect to login page */}
          <button
            onClick={handleGoToLogin}
            className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700"
          >
            Go to Login
          </button>
        </div>

        {/* Right Side - Image (50% width) */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-gray-50 min-h-[500px]">
          <img
            src="/img/Apotek.jpeg" // Replace with an appropriate image
            alt="Waiting for confirmation"
            className="w-full h-auto max-w-3xl"
          />
        </div>
      </div>
    </div>
  );
}
