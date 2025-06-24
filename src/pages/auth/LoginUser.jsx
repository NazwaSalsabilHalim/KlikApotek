import React, { useState } from 'react';
// src/LoginUser.jsx
import { supabase } from '../../supabaseClient'; // Correct import for named export

// Your login logic continues here...
 // Pastikan konfigurasi Supabase sudah benar
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate(); // Untuk mengarahkan pengguna setelah login berhasil

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');

    // Lakukan autentikasi dengan Supabase Auth
    const { data: user, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) {
      console.error('Login Error:', error);  // Log error untuk mendapatkan detail error
      setErrorMessage('Invalid email or password');
      setIsLoading(false);
      return;
    }

    // Setelah login berhasil, verifikasi data pengguna di tabel `pembeli`
    const { data, queryError } = await supabase
      .from('pembeli')
      .select('*')
      .eq('email', email)  // Cek berdasarkan email
      .single();  // Ambil satu baris berdasarkan email

    if (queryError) {
      setErrorMessage('Error fetching user data');
    } else if (data) {
      setErrorMessage('');
      alert('Login successful!');
      // Arahkan pengguna ke halaman lain, misalnya dashboard
      navigate('/');
    } else {
      setErrorMessage('User not found in pembeli table');
    }

    setIsLoading(false);
  };

  // Fungsi untuk menangani proses forgot password
  const handleForgotPassword = async () => {
    const { error } = await supabase.auth.api.resetPasswordForEmail(email);
    if (error) {
      setErrorMessage('Error sending password reset email');
    } else {
      alert('Password reset email sent!');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="flex bg-white rounded-2xl shadow-lg w-full max-w-5xl p-6">
        {/* Left Side - Form (50% width, increased min height) */}
        <div className="w-full md:w-1/2 p-6 min-h-[500px]">
          <h2 className="text-2xl font-bold mb-6">Login</h2>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                placeholder="john.doe@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="************"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <span className="absolute right-3 top-2.5 cursor-pointer">
                  🔒
                </span>
              </div>
            </div>

            {/* Display error message if there is any */}
            {errorMessage && (
              <div className="text-red-500 text-sm">{errorMessage}</div>
            )}

            <div className="flex items-center justify-between text-sm">
              <label className="inline-flex items-center">
                <input type="checkbox" className="form-checkbox" />
                <span className="ml-2">Remember me</span>
              </label>
              <a href="#" onClick={handleForgotPassword} className="text-red-400 hover:underline">
                Forgot Password
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700"
              disabled={isLoading}
            >
              {isLoading ? 'Logging in...' : 'Login'}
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
            src="/img/Apotek.jpeg" // Ganti dengan path atau URL gambar yang sesuai
            alt="Secure Login"
            className="w-full h-auto max-w-3xl"
          />
        </div>
      </div>
    </div>
  );
}
