
import React, { useState } from 'react';
import { INITIATIVES } from '../constants';
import { Search, Filter, PlayCircle } from 'lucide-react';

const Initiatives: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Education', 'Health', 'Sustainability', 'Women Empowerment'];

  const filteredInitiatives = activeCategory === 'All' 
    ? INITIATIVES 
    : INITIATIVES.filter(i => i.category === activeCategory);

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-16 text-center max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold font-serif mb-6">Our Impact Programs</h1>
          <p className="text-slate-600 text-lg">
            We operate through 4 primary verticals, each designed to tackle a specific developmental challenge in the region of Odisha.
          </p>
        </header>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-3 rounded-full text-sm font-bold transition-all ${
                activeCategory === cat 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {filteredInitiatives.map((item, index) => (
            <div key={item.id} className={`flex flex-col lg:flex-row gap-8 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="w-full lg:w-1/2 relative group">
                <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl relative">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all flex items-center justify-center">
                    <button className="bg-white/20 backdrop-blur-md p-4 rounded-full text-white hover:scale-110 transition-all border border-white/40">
                      <PlayCircle className="w-8 h-8 fill-current" />
                    </button>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-2xl shadow-xl z-10 hidden sm:block">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Reach</p>
                  <p className="text-xl font-bold text-indigo-900">{item.impactCount}</p>
                </div>
              </div>
              <div className="w-full lg:w-1/2 space-y-6">
                <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded uppercase tracking-wider">
                  {item.category}
                </span>
                <h2 className="text-3xl font-bold text-slate-900">{item.title}</h2>
                <p className="text-slate-600 leading-relaxed text-lg italic">
                  "Working on the ground to provide sustainable solutions for long-term prosperity."
                </p>
                <p className="text-slate-600 leading-relaxed">
                  {item.description} This program focuses on root-level issues by engaging local community leaders and leveraging modern technology to scale impact effectively across the state.
                </p>
                <button className="text-indigo-600 font-bold border-b-2 border-indigo-100 hover:border-indigo-600 transition-all pb-1">
                  Learn about this program
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Impact Map Placeholder */}
        <section className="mt-32 p-12 bg-slate-900 rounded-[3rem] text-white relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600 rounded-full blur-[120px] opacity-20"></div>
           <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold font-serif mb-6">Real-time Impact Map</h2>
                <p className="text-slate-400 text-lg mb-8">We track every rupee and every hour spent to ensure maximum efficiency. Our dashboard provides transparency to all stakeholders.</p>
                <div className="space-y-6">
                   <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center">
                        <Users className="w-6 h-6 text-indigo-400" />
                      </div>
                      <div>
                        <p className="text-xl font-bold">12,450</p>
                        <p className="text-sm text-slate-400">Active Volunteers</p>
                      </div>
                   </div>
                   <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                        <Globe className="w-6 h-6 text-green-400" />
                      </div>
                      <div>
                        <p className="text-xl font-bold">30 Districts</p>
                        <p className="text-sm text-slate-400">Full Coverage achieved in 2024</p>
                      </div>
                   </div>
                </div>
              </div>
              <div className="bg-slate-800 aspect-square rounded-2xl flex items-center justify-center text-slate-500 font-bold border border-slate-700">
                [ Interactive Impact Map Integration ]
              </div>
           </div>
        </section>
      </div>
    </div>
  );
};

const Users = ({ className }: { className: string }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const Globe = ({ className }: { className: string }) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>;

export default Initiatives;
