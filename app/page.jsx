"use client";

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Host A Hackathon At Malla Reddy University</h1>
            <div className="space-x-6">
              <Link href="/" className="text-gray-600 hover:text-blue-600">Home</Link>
              <Link href="/about" className="text-gray-600 hover:text-blue-600">About</Link>
              <Link href="/contact" className="text-gray-600 hover:text-blue-600">Contact</Link>
            </div>
          </div>
        </div>
      </nav>
      
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Host A Hackathon At Malla Reddy University
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Comprehensive guide and insights about host a hackathon at malla reddy university based on extensive research
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/about" className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition">
              Learn More
            </Link>
            <Link href="/contact" className="bg-gray-200 text-gray-800 px-8 py-3 rounded-lg hover:bg-gray-300 transition">
              Get in Touch
            </Link>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">[MICROSCOPE]</span>
            </div>
            <h3 className="text-xl font-semibold mb-3">Research-Based</h3>
            <p className="text-gray-600">Comprehensive insights from extensive research and analysis</p>
          </div>
          
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">[BAR_CHART]</span>
            </div>
            <h3 className="text-xl font-semibold mb-3">Data-Driven</h3>
            <p className="text-gray-600">Current trends and market insights from reliable sources</p>
          </div>
          
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">[ROCKET]</span>
            </div>
            <h3 className="text-xl font-semibold mb-3">Future-Ready</h3>
            <p className="text-gray-600">Strategic insights and emerging opportunities</p>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-6">Key Insights</h2>
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700"> How to Host a Student Hackathon - GitKraken: You will want volunteers who can not only help you plan the event and secure sponsors but also volunteers to assist onsite when the time comes (setting up.  Hack Nirvana: Hackathon | Malla Reddy University: Hack-Nirvana is a premier 30-hour National Level Hackathon organized by the Department of Artificial Intelligence & Machine Learning at Malla Reddy U.</p>
          </div>
        </div>
      </main>
    </div>
  );
}