/**
 * App.jsx
 * Root component — sets up Router, Navbar, Footer, CustomCursor.
 * useCustomCursor is called here so the cursor is always active.
 */
import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import Home from './pages/Home'
import useCustomCursor from './hooks/useCustomCursor'

function AppContent() {
  // Activate custom cursor tracking
  useCustomCursor()

  return (
    <>
      {/* Custom cursor overlay */}
      <CustomCursor />

      {/* Sticky navigation */}
      <Navbar />

      {/* Page routes */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Add more routes here as the site grows:
              <Route path="/blog" element={<Blog />} />
              <Route path="/classes" element={<Classes />} />
          */}
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
