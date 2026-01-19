import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-theme-secondary border-t border-theme py-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-4">
            <div className='w-10 h-10 accent-gradient rounded-xl flex items-center justify-center'>
              <span className='text-white font-bold text-xl'>A</span>
            </div>
            <span className='text-xl font-bold text-theme-primary'>ArvindWrites</span>
          </div>
          
          {/* Description */}
          <p className="text-theme-secondary text-sm max-w-md mb-6">
            Share your thoughts and connect with amazing writers from around the world.
          </p>
          
          {/* Copyright */}
          <p className="text-theme-muted text-sm">
            © {new Date().getFullYear()} ArvindWrites. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer