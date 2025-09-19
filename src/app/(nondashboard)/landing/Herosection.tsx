"use client"
import Image from "next/image"
import React from "react"
import { motion } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const Herosection = () => {
  return (
    <div className="relative h-screen">
      <Image
        src="/landing-splash.jpg"
        alt="Hero section landing page"
        fill
        className="object-cover object-center"
        priority
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Hero text */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center px-4 w-full max-w-4xl"
      >
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
          Start your journey to find the perfect place to call home
        </h1>
        <p className="text-lg sm:text-xl text-gray-200 mb-8">
          Explore our wide range of rental properties tailored to fit your lifestyle and needs!
        </p>
        <div className="flex justify-center">
          <Input
            type="text"
            value="search query"
            onChange={() => {}}
            placeholder="Search by city/neighbourhood or address"
            className="w-full max-w-lg h-12 rounded-none rounded-l-xl border-none bg-white"
          />
          <Button onClick={()=>{}}
            className="bg-secondary-500 text-white rounded-none rounded-r-xl border-none hover:!bg-secondary-600 h-12">Search</Button>
        </div>
      </motion.div>
    </div>
  )
}

export default Herosection
