import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <main className="min-h-[80vh] flex items-center justify-center pt-20 px-6">
      <div className="max-w-xl text-center">
        <div className="text-[8rem] md:text-[10rem] font-display font-black text-primary leading-none">404</div>
        <h1 className="text-2xl md:text-4xl font-display font-bold text-slate-900 mt-4 mb-6 tracking-tight">
          We couldn't find that page
        </h1>
        <p className="text-slate-500 font-medium mb-12 leading-relaxed">
          The link may be outdated or the page has moved. Head back to the homepage
          or browse our capabilities and projects.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-primary-dark transition-colors inline-flex items-center justify-center gap-3"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <Link
            to="/projects"
            className="border border-slate-200 text-slate-700 px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-widest hover:border-primary hover:text-primary transition-colors"
          >
            View Projects
          </Link>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
