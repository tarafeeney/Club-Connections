import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';

function LogIn() {
  // State for handling form inputs
  const [emailPrefix, setEmailPrefix] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Function to handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check if email and password are provided
    if (!emailPrefix || !password) {
      setErrorMessage('Please enter both email and password.');
      return;
    }

    const sid = emailPrefix;
    console.log(emailPrefix);
    try {
      const response = await fetch(`/db/api/people/sid?sid=${encodeURIComponent(sid)}`);
      const data = await response.json();
      console.log(response.status);
      if (response.ok) {
        // Person exists in the database, proceed with login
        console.log('Person found:', data);
        // Add logic to handle successful login here
      } else {
        // Person does not exist in the database
        setErrorMessage('Invalid username or password.');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      setErrorMessage('An error occurred. Please try again later.');
    }
  };

  return (
    <div>
      <Header />
      <div className="container mx-auto flex justify-center items-center h-screen">
        <form onSubmit={handleSubmit} className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
          {errorMessage && <div className="text-red-500 mb-4">{errorMessage}</div>}
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
              Email
            </label>
            <div className="flex items-center">
              <input
                className="shadow appearance-none border rounded-l w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                id="email"
                type="text"
                placeholder="Your email prefix"
                value={emailPrefix}
                onChange={(e) => setEmailPrefix(e.target.value)}
              />
              <span className="bg-gray-300 text-gray-700 py-2 px-3 rounded-r">{'@rpi.edu'}</span>
            </div>
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
              Password
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="password"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="flex items-center justify-between">
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
              type="submit"
            >
              Sign In
            </button>
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
}

export default LogIn;
