
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Heart, Users, Globe, ChevronRight, Quote } from 'lucide-react';
import { INITIATIVES, STORIES } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-full h-full">
          <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-100 rounded-full blur-3xl opacity-60 animate-pulse"></div>
          <div className="absolute bottom-[10%] left-[-5%] w-[40%] h-[40%] bg-orange-50 rounded-full blur-3xl opacity-60"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold tracking-widest uppercase">
              <Star className="w-4 h-4" />
              <span>Building a Resilient Odisha</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold font-serif leading-tight text-slate-900">
              Transforming <span className="text-indigo-600 underline decoration-indigo-200 decoration-8 underline-offset-8">Lives</span>, Empowering Dreams.
            </h1>
            
            <p className="text-xl text-slate-600 leading-relaxed max-w-lg">
              We bridge the gap between resources and results, bringing education, health, and sustainable growth to every corner of Odisha.
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
              <Link to="/initiatives" className="group bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center">
                Our Impact
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/donate" className="bg-white text-indigo-900 border-2 border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:border-indigo-600 hover:bg-slate-50 transition-all text-center">
                Donate Now
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl transform rotate-1 border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=800" 
                alt="Happy Children in Odisha" 
                className="w-full h-auto object-cover aspect-[4/5]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <p className="text-sm font-medium uppercase tracking-widest mb-1">Spotlight</p>
                <p className="text-2xl font-bold">Shiksha Jyoti Education Drive</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Summary Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="h-64 bg-slate-100 rounded-3xl overflow-hidden shadow-inner">
                  <img src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" alt="Mission" />
                </div>
                <div className="h-48 bg-indigo-600 rounded-3xl flex items-center justify-center p-8 text-white">
                   <p className="text-2xl font-serif font-bold italic">"Empowerment is not a gift, it is a right."</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="h-48 bg-orange-100 rounded-3xl overflow-hidden shadow-inner">
                   <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Mission" />
                </div>
                <div className="h-64 bg-slate-100 rounded-3xl overflow-hidden">
                   <img src="https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" alt="Mission" />
                </div>
              </div>
            </div>
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold font-serif leading-tight">Driven by a Simple <br/><span className="text-indigo-600">Mission & Vision</span></h2>
              <div className="space-y-6">
                 <div className="flex space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                       <Heart className="w-6 h-6 text-indigo-600" />
                    </div>
                    <div>
                       <h3 className="text-xl font-bold mb-2">The Mission</h3>
                       <p className="text-slate-600 leading-relaxed">To create sustainable pathways out of poverty for Odisha's most vulnerable through integrated social interventions.</p>
                    </div>
                 </div>
                 <div className="flex space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                       <Globe className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                       <h3 className="text-xl font-bold mb-2">The Vision</h3>
                       <p className="text-slate-600 leading-relaxed">A future where every village in Odisha is a self-sustaining ecosystem of growth, health, and literacy.</p>
                    </div>
                 </div>
              </div>
              <Link to="/about" className="inline-flex items-center text-indigo-600 font-bold group">
                Learn more about our history <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Initiatives Grid (Existing) */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold font-serif mb-4">Our Core Initiatives</h2>
              <p className="text-slate-600">Explore the different ways we are building a better future for Odisha, focusing on sustainable pillars of development.</p>
            </div>
            <Link to="/initiatives" className="text-indigo-600 font-bold flex items-center hover:translate-x-1 transition-transform">
              View All Projects <ChevronRight className="ml-1 w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {INITIATIVES.map((item) => (
              <div key={item.id} className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-1 rounded mb-4 inline-block">
                    {item.category}
                  </span>
                  <h3 className="text-xl font-bold mb-2 text-slate-900 group-hover:text-indigo-600 transition-colors">{item.title}</h3>
                  <p className="text-sm text-slate-500 line-clamp-2 mb-6">{item.description}</p>
                  <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                    <span className="text-sm font-bold text-indigo-900">{item.impactCount}</span>
                    <button className="text-slate-400 hover:text-indigo-600">
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-serif mb-6">Stories of Change</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Real people, real impact. Witness the transformation made possible by your support.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {STORIES.map((story) => (
              <div key={story.id} className="bg-slate-50 rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row group hover:bg-white hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-slate-100">
                <div className="w-full md:w-1/2 h-80 md:h-auto overflow-hidden relative">
                  <img src={story.image} alt={story.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute top-6 left-6">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-xs font-bold text-indigo-600 shadow-sm uppercase tracking-wider">
                      {story.category}
                    </span>
                  </div>
                </div>
                <div className="w-full md:w-1/2 p-10 flex flex-col justify-center">
                  <Quote className="w-10 h-10 text-indigo-200 mb-6" />
                  <h3 className="text-2xl font-bold mb-4 font-serif text-slate-900">{story.title}</h3>
                  <p className="text-slate-600 text-lg italic mb-8 leading-relaxed">"{story.quote}"</p>
                  <div className="mt-auto border-t border-slate-200 pt-6">
                    <p className="font-bold text-slate-900">— {story.name}</p>
                    <p className="text-sm text-slate-500 uppercase tracking-widest font-medium">Beneficiary</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action (Existing) */}
      <section className="py-24 bg-indigo-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-indigo-500 -skew-x-12 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white font-serif mb-8">Ready to make a difference?</h2>
          <p className="text-indigo-100 text-xl max-w-2xl mx-auto mb-12">
            Your support provides the resources needed to change lives. Join our community of 12,000+ donors and volunteers.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/donate" className="bg-white text-indigo-600 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-slate-50 transition-all shadow-xl">
              Support Our Projects
            </Link>
            <Link to="/contact" className="bg-indigo-700 text-white border-2 border-indigo-400 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-indigo-800 transition-all">
              Become a Volunteer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
