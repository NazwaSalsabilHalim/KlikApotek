import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';  // Make sure to import the Supabase client

const HeaderGuest = () => {
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false); // State for toggling dropdown
  const dropdownRef = useRef(null); // Reference for dropdown menu

  // Check the user status on page load and whenever the user logs in/out
  useEffect(() => {
    const fetchSession = async () => {
      const { data: session } = await supabase.auth.getSession();  // Use getSession instead of session()
      setUser(session?.user);

      // Subscribe to session changes
      const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user);
      });

      return () => {
        authListener?.unsubscribe();
      };
    };

    fetchSession();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut(); // Sign out the user
    setUser(null);  // Reset the user state
    setDropdownOpen(false); // Close the dropdown on logout
  };

  // Close dropdown if clicked outside of it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false); // Close the dropdown if clicked outside
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Extract username from email (take only alphabetic characters before any number)
  const username = user ? user.email.split('@')[0].replace(/[^a-zA-Z].*/, '') : '';

  return (
    <header className="bg-white shadow-md px-10 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center space-x-4">
        <img src="/img/LogoApotek.png" alt="KlikApotek Logo" className="h-30 w-30" />
        <span className="text-2xl font-bold text-black-800">KlikApotek</span>
      </div>

      <nav className="flex space-x-6">
        <Link to="/" className="text-green-600 font-extrabold">Beranda</Link>
        <a href="#about" className="text-black-700">Tentang Kami</a>
        <a href="/Product" className="text-black-700">Produk</a>
        <a href="#Ulasan" className="text-black-700">Ulasan</a>
        <a href="#Artikel" className="text-black-700">Artikel</a>
      </nav>

      {/* Conditionally render profile or login/signup links */}
      {user ? (
        <div className="flex items-center space-x-4">
          {/* Display user name on the left */}
          <span className="text-black-700">{username || 'User'}</span>

          {/* Profile icon and dropdown menu */}
          <div className="relative" ref={dropdownRef}>
            <img
              src={`https://www.gravatar.com/avatar/${user.email}?d=mp&s=30`} // Gravatar URL (replace with user's custom image if available)
              alt="Profile"
              className="w-8 h-8 rounded-full cursor-pointer"
              onClick={() => setDropdownOpen(!dropdownOpen)} // Toggle dropdown on click
            />

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white shadow-md rounded-md p-2">
                <button
                  onClick={handleLogout}
                  className="w-full text-red-600 font-bold py-1 px-4 text-left hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="flex space-x-4">
          <Link to="/LoginGuest" className="text-black-700">Login</Link>
          <Link to="/DaftarAkun" className="text-black-700">Sign Up</Link>
        </div>
      )}
    </header>
  );
};

export default HeaderGuest;
