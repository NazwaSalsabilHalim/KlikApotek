import React, { useState, useEffect } from 'react';
import { supabase } from '../../supabaseClient'; // Correct import for Supabase client
import { useNavigate } from 'react-router-dom';

export default function DaftarAkunUser() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [username, setUsername] = useState(''); // New state for username
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate(); // For redirecting the user after successful registration

  useEffect(() => {
    // Mengecek status pengguna saat pertama kali halaman dimuat
    const checkUser = async () => {
      const user = supabase.auth.user();
      if (user) {
        // Jika pengguna sudah terverifikasi, arahkan ke dashboard
        if (user.email_confirmed_at) {
          navigate('/dashboard'); // Ganti dengan rute dashboard Anda
        }
      }
    };

    checkUser();
  }, [navigate]);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');

    // Trim email to remove spaces before and after
    const emailTrimmed = email.trim();

    // Validate that passwords match
    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match');
      setIsLoading(false);
      return;
    }

    // Validate email format (using stricter regex)
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(emailTrimmed)) {
      setErrorMessage('Please enter a valid email address');
      setIsLoading(false);
      return;
    }

    // Validate password strength (minimum 8 characters)
    if (password.length < 8) {
      setErrorMessage('Password must be at least 8 characters long');
      setIsLoading(false);
      return;
    }

    // Validate username (minimum 3 characters)
    if (username.length < 3) {
      setErrorMessage('Username must be at least 3 characters long');
      setIsLoading(false);
      return;
    }

    try {
      // Create user with Supabase Auth
      const { data, error } = await supabase.auth.signUp({
        email: emailTrimmed,
        password: password,
      });

      if (error) {
        console.error('Signup Error:', error.message); // Log error to get error details
        setErrorMessage('Error creating account: ' + error.message);
        setIsLoading(false);
        return;
      }

      // Store username in the profiles table
      const { error: profileError } = await supabase
        .from('profiles') // Assuming you have a profiles table for additional user information
        .upsert({ user_id: data.user.id, username }); // Store the username

      if (profileError) {
        console.error('Error updating profile:', profileError.message);
      }

      alert('Please check your email for confirmation.');
      navigate('/Confirmation'); // Redirect to a confirmation page or message

    } catch (error) {
      setErrorMessage('An unexpected error occurred. Please try again later.');
      console.error('Unexpected Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="flex bg-white rounded-2xl shadow-lg w-full max-w-5xl p-6">
        {/* Left Side - Form (50% width, increased min height) */}
        <div className="w-full md:w-1/2 p-6 min-h-[500px]">
          <h2 className="text-2xl font-bold mb-6">Sign Up</h2>

          <form onSubmit={handleSignUp} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Username</label>
              <input
                type="text"
                placeholder="Your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                placeholder="john.doe@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input
                type="password"
                placeholder="************"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Confirm Password</label>
              <input
                type="password"
                placeholder="************"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            {/* Display error message if there is any */}
            {errorMessage && (
              <div className="text-red-500 text-sm">{errorMessage}</div>
            )}

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700"
              disabled={isLoading}
            >
              {isLoading ? 'Creating account...' : 'Sign Up'}
            </button>

            <p className="text-center text-sm mt-4">
              Already have an account?{' '}
              <a href="/LoginGuest" className="text-red-500 font-medium hover:underline">
                Login
              </a>
            </p>
          </form>
        </div>

        {/* Right Side - Image (50% width, increased min height) */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-gray-50 min-h-[500px]">
          <img
            src="/img/Apotek.jpeg" // Change to your image URL
            alt="Secure Signup"
            className="w-full h-auto max-w-3xl"
          />
        </div>
      </div>
    </div>
  );
}
