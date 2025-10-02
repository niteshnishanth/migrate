import React, { use, useEffect } from 'react'
import Navbar from './Components/Navbar.jsx'
import SignIn from './Components/SignIn.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import PublicPostings from './Components/PublicPostings.jsx';
import { Routes, Route } from 'react-router-dom';
import NewPost from './Components/NewPost.jsx';
function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') === 'true');
  const [showSignIn, setShowSignIn] = useState(localStorage.getItem('username') ||null);
  const [username, setUsername] = useState(null); // New state for username
  useEffect(() => {
    console.log("App component - isLoggedIn:", isLoggedIn);
    console.log("App component - username:", username);
  }, [isLoggedIn, username]); 
  return (
    <>
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} setShowSignIn={setShowSignIn} username={username} setUsername={setUsername} />

      <main className="container mt-4">
        {!isLoggedIn && showSignIn && (
          <SignIn setIsLoggedIn={setIsLoggedIn} setShowSignIn={setShowSignIn} setUsername={setUsername} />
        )}
      </main>
      
      
        <Routes>
          <Route path="/" element={<PublicPostings />} />
          <Route path="/newpost" element={<NewPost />} />
        </Routes>
       
    </>
  )
}

export default App