"use client"
import Image from 'next/image'
import React from 'react'
import { motion } from "framer-motion";
import Link from 'next/link'

const CallToActionSection = () => {
  return (
    <div className="relative py-32 min-h-[600px] flex items-center">
      {/* Background */}
      <Image 
        src="/landing-call-to-action.jpg"
        alt="flatEase Search Section Background"
        fill
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative w-full max-w-4xl xl:max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 text-center"
      >
        <div className="flex flex-col items-center">
          {/* Title */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Find Your Dream Rental Property
          </h2>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl">
            Discover a wide range of rental properties in your desired location.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-block text-primary-700 bg-white rounded-lg px-6 py-3 font-semibold border-2 border-white hover:bg-primary-500 hover:text-primary-50 hover:border-primary-500 transition-all duration-300 transform hover:scale-105"
            >
              Search
            </button>

            <Link href="/signup" scroll={false}>
              <span className="inline-block text-white bg-secondary-500 rounded-lg px-6 py-3 font-semibold border-2 border-secondary-500 hover:bg-secondary-600 hover:border-secondary-600 transition-all duration-300 transform hover:scale-105">
                Sign Up
              </span>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default CallToActionSection