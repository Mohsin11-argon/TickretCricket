"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const categories = [
  {
    id: 1,
    title: 'NFL',
    image: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?auto=format&fit=crop&q=80',
    link: '/get-offer?category=nfl'
  },
  {
    id: 2,
    title: 'MLB',
    image: 'https://images.unsplash.com/photo-1562077981-4d7eafd44932?auto=format&fit=crop&q=80',
    link: '/get-offer?category=mlb'
  },
  {
    id: 3,
    title: 'NBA',
    image: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&q=80',
    link: '/get-offer?category=nba'
  },
  {
    id: 4,
    title: 'Concerts',
    image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80',
    link: '/get-offer?category=concerts'
  }
];

export default function CategoriesSection() {
  const [imageErrors, setImageErrors] = useState({});

  const handleImageError = (id) => {
    setImageErrors(prev => ({ ...prev, [id]: true }));
  };

  return (
    <section className="py-20 bg-slate-900 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
            We Buy All Event Tickets
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Top dollar paid for premium sports and concert tickets
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link href={category.link} key={category.id} className="block w-full">
              <motion.div
                className="relative h-[400px] rounded-2xl overflow-hidden cursor-pointer group shadow-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3 }}
                style={{ backgroundColor: '#1e293b' }}
              >
                {/* Image using Next.js Image component with unoptimized prop */}
                {!imageErrors[category.id] && (
                  <Image
                    src={category.image}
                    alt={`Professional ${category.title} event`}
                    fill
                    unoptimized={true}
                    priority={true}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    onError={() => handleImageError(category.id)}
                  />
                )}
                
                {/* Fallback if image fails */}
                {imageErrors[category.id] && (
                   <div className="absolute inset-0 flex items-center justify-center bg-slate-900 text-slate-500">
                     <span className="text-xl font-bold text-slate-400">{category.title}</span>
                   </div>
                )}
                
                {/* Dark Linear Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-90 transition-opacity duration-300" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 p-6 w-full z-10">
                  <h3 className="text-2xl font-bold text-white mb-1 transform translate-y-0 transition-transform duration-300">
                    {category.title}
                  </h3>
                  {/* "Get an offer ->" small link */}
                  <p className="text-[#10b981] text-sm font-bold tracking-wide flex items-center gap-1 mt-2 uppercase">
                    GET AN OFFER <span>&rarr;</span>
                  </p>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
