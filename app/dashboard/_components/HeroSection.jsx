"use client"
import React from 'react'

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Ace Your Interviews with Confidence
          </h1>
          <p className="max-w-2xl mx-auto text-sm md:text-lg opacity-90">
            Curated resources and AI-powered practice to help you prepare smarter and faster.
          </p>
        </div>
      </div>
    </section>
  )
}

