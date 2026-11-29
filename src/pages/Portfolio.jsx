import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Works from '../components/Works';

// /portfolio — усі роботи (справжні фото від Сергія, дані — src/data/works.js).
export default function Portfolio() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <Link to="/" className="inline-flex text-gray-400 hover:text-[#FFD60A] transition-colors items-center gap-2 group mb-6">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Повернутися на головну</span>
        </Link>
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4">
          Наші <span className="text-[#FFD60A]">роботи</span>
        </h1>
        <p className="text-gray-400 max-w-3xl text-lg">
          Кухні, передпокої, вітальні й дитячі, які ми зробили й встановили. Натисніть на роботу, щоб переглянути всі фото.
        </p>
      </div>
      <Works showHeading={false} />
    </div>
  );
}
