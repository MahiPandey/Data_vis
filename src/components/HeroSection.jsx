import React from 'react'

export default function HeroSection({data}){
  return (
    <section className="grid md:grid-cols-2 gap-8 items-center">
      {/* Left: heading + description */}
      <div className="space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold leading-tight">
          {data.title}
        </h2>
        <p className="text-gray-600 text-lg">
          {data.description}
        </p>

        {/* <div className="flex gap-3">
          <button className="px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
            Get started
          </button>
          <button className="px-5 py-2 border border-gray-300 rounded-md hover:bg-gray-100 transition">
            Learn more
          </button>
        </div> */}
      </div>

      {/* Right: images */}
      <div className="flex flex-col sm:flex-row sm:space-x-4 gap-4 justify-center">
        <div className="flex-1 rounded-lg overflow-hidden shadow-lg">
          <img
            src={data.image1Url}
            alt="Sample 1"
            className="w-full h-64 object-cover"
          />
        </div>

        <div className="flex-1 rounded-lg overflow-hidden shadow-lg">
          <img
            src={data.image2Url}
            alt="Sample 2"
            className="w-full h-64 object-cover"
          />
        </div>
      </div>
    </section>
  )
}
