
import React, { useState, useEffect } from 'react';
import { TEAM } from '../constants';
import { 
  Target, Eye, ShieldCheck, Heart, Linkedin, Twitter, Mail, 
  Phone, MapPin, Send, CheckCircle2, MessageSquare, 
  Repeat, Share2, Instagram, Facebook, ExternalLink, Bot
} from 'lucide-react';

const MOCK_SOCIAL_POSTS = [
  {
    id: 1,
    platform: 'Twitter',
    user: 'Unnati Odisha',
    handle: '@unnati_odisha',
    time: '2h ago',
    content: 'Thrilled to announce that our #ShikshaJyoti program has reached 5,000 students in the Koraput district! 📚 Thank you to all our volunteers for making this possible. #EducationForAll #Odisha',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=600',
    likes: '1.2k',
    retweets: '450'
  },
  {
    id: 2,
    platform: 'Instagram',
    user: 'Unnati Odisha',
    handle: 'unnati.odisha',
    time: '5h ago',
    content: 'Highlights from our weekend reforestation drive at Ganjam coast. Together, we planted over 2,000 saplings today! 🌱🌊 #GreenOdisha #Sustainability #ClimateAction',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600',
    likes: '3.4k',
    retweets: '120'
  },
  {
    id: 3,
    platform: 'Facebook',
    user: 'Unnati Odisha NGO',
    handle: 'unnati_odisha_ngo',
    time: '1d ago',
    content: 'Providing essential healthcare and nutrition support to mothers in remote villages of Mayurbhanj. Our Nua Jiban vans are reaching the unreached. ❤️ #RuralHealthcare #OdishaDevelopment',
    image: 'https://images.unsplash.com/photo-1584515606963-479a99e58a41?auto=format&fit=crop&q=80&w=600',
    likes: '890',
    retweets: '230'
  }
];

const About: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activePlatform, setActivePlatform] = useState('All');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <section className="text-center mb-24">
          <h1 className="text-5xl md:text-6xl font-bold font-serif mb-6 text-slate-900">Dedicated to the <span className="text-indigo-600">Soul of Odisha</span></h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Founded in 2012, <span className="font-bold text-slate-900">Unnati Odisha</span> is a non-profit organization committed to creating a resilient, equitable, and sustainable future for the marginalized communities of Odisha.
          </p>
        </section>

        {/* Mission & Vision Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          <div className="bg-white p-12 rounded-[2.5rem] shadow-xl border border-slate-100 relative overflow-hidden group hover:shadow-indigo-100 transition-all">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
              <Target className="w-32 h-32 text-indigo-600" />
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mb-8">
                <Target className="w-8 h-8 text-indigo-600" />
              </div>
              <h2 className="text-3xl font-bold mb-6 font-serif">Our Mission</h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                To empower marginalized individuals through targeted education, accessible healthcare, and sustainable livelihood programs, fostering self-reliance and community resilience across all 30 districts of Odisha.
              </p>
            </div>
          </div>

          <div className="bg-slate-900 p-12 rounded-[2.5rem] shadow-xl text-white relative overflow-hidden group hover:shadow-indigo-900/20 transition-all">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
              <Eye className="w-32 h-32 text-white" />
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8 backdrop-blur-sm">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-6 font-serif">Our Vision</h2>
              <p className="text-slate-200 text-lg leading-relaxed">
                A thriving, inclusive Odisha where every citizen has the resources and opportunity to achieve their full potential, living in harmony with a restored and protected natural environment.
              </p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-serif mb-4">The Hearts Behind the Vision</h2>
            <p className="text-slate-500 max-w-2xl mx-auto italic">"Individually we are a drop, together we are an ocean." - Our diverse team of 200+ professionals and 12,000+ volunteers.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM.map((member, i) => (
              <div key={i} className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-lg hover:-translate-y-2 transition-all duration-500">
                <div className="relative h-72 overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6 space-x-4">
                    <a href="#" className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-indigo-600 transition-all">
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a href="#" className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-indigo-600 transition-all">
                      <Twitter className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
                  <p className="text-indigo-600 text-sm font-semibold mb-3">{member.role}</p>
                  <p className="text-slate-500 text-sm leading-relaxed line-clamp-2">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Live Social Feed Section */}
        <section className="mb-32">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-3 h-3 bg-rose-500 rounded-full animate-ping"></div>
                <span className="text-rose-500 font-bold uppercase tracking-widest text-xs">Live Feed</span>
              </div>
              <h2 className="text-4xl font-bold font-serif">Community in Action</h2>
              <p className="text-slate-600 mt-2">See how our mission comes to life through real-time updates from the field.</p>
            </div>
            <div className="flex space-x-2 bg-slate-100 p-1 rounded-xl">
              {['All', 'Twitter', 'Instagram', 'Facebook'].map(p => (
                <button 
                  key={p}
                  onClick={() => setActivePlatform(p)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activePlatform === p ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'}`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_SOCIAL_POSTS.filter(post => activePlatform === 'All' || post.platform === activePlatform).map((post) => (
              <div key={post.id} className="bg-white rounded-[2rem] shadow-xl overflow-hidden border border-slate-50 group hover:shadow-2xl transition-all duration-300">
                <div className="p-6 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">U</div>
                    <div>
                      <p className="font-bold text-sm text-slate-900">{post.user}</p>
                      <p className="text-xs text-slate-500">{post.handle}</p>
                    </div>
                  </div>
                  {post.platform === 'Twitter' && <Twitter className="w-5 h-5 text-sky-400" />}
                  {post.platform === 'Instagram' && <Instagram className="w-5 h-5 text-pink-500" />}
                  {post.platform === 'Facebook' && <Facebook className="w-5 h-5 text-blue-600" />}
                </div>
                <div className="px-6 pb-4">
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">{post.content}</p>
                </div>
                {post.image && (
                  <div className="h-64 overflow-hidden">
                    <img src={post.image} alt="Post content" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                )}
                <div className="p-6 flex items-center justify-between border-t border-slate-50">
                  <div className="flex space-x-6 text-slate-400">
                    <button className="flex items-center space-x-1.5 hover:text-rose-500 transition-colors">
                      <Heart className="w-4 h-4" />
                      <span className="text-xs font-medium">{post.likes}</span>
                    </button>
                    <button className="flex items-center space-x-1.5 hover:text-indigo-600 transition-colors">
                      <MessageSquare className="w-4 h-4" />
                      <span className="text-xs font-medium">Comments</span>
                    </button>
                    <button className="flex items-center space-x-1.5 hover:text-emerald-500 transition-colors">
                      <Repeat className="w-4 h-4" />
                      <span className="text-xs font-medium">{post.retweets}</span>
                    </button>
                  </div>
                  <span className="text-[10px] font-bold text-slate-300 uppercase">{post.time}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
             <button className="inline-flex items-center space-x-2 text-indigo-600 font-bold hover:translate-x-1 transition-all">
                <span>Load More Activity</span>
                <ExternalLink className="w-4 h-4" />
             </button>
          </div>
        </section>

        {/* Contact Us Section */}
        <section id="contact" className="relative">
          <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
            {/* Left: Info */}
            <div className="bg-slate-900 p-12 lg:p-16 text-white flex flex-col justify-between relative overflow-hidden">
               <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-600 rounded-full blur-[120px] opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
               <div className="relative z-10">
                 <h2 className="text-4xl font-bold font-serif mb-6">Get in Touch</h2>
                 <p className="text-slate-400 text-lg mb-12">Have questions about our initiatives or want to partner with us? Our team is here to help.</p>
                 
                 <div className="space-y-8">
                    <div className="flex items-center space-x-6">
                       <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                          <Mail className="w-6 h-6 text-indigo-400" />
                       </div>
                       <div>
                          <p className="text-sm text-slate-400 uppercase tracking-widest font-bold">Email Us</p>
                          <p className="text-lg font-medium">hello@unnataodisha.org</p>
                       </div>
                    </div>
                    <div className="flex items-center space-x-6">
                       <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                          <Phone className="w-6 h-6 text-indigo-400" />
                       </div>
                       <div>
                          <p className="text-sm text-slate-400 uppercase tracking-widest font-bold">Call Us</p>
                          <p className="text-lg font-medium">+91 98765 43210</p>
                       </div>
                    </div>
                    <div className="flex items-center space-x-6">
                       <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                          <MapPin className="w-6 h-6 text-indigo-400" />
                       </div>
                       <div>
                          <p className="text-sm text-slate-400 uppercase tracking-widest font-bold">Our Office</p>
                          <p className="text-lg font-medium">Sector 1, Bhubaneswar, Odisha, 751001</p>
                       </div>
                    </div>
                 </div>
               </div>

               <div className="mt-16 pt-12 border-t border-slate-800 relative z-10">
                  <p className="text-slate-500 mb-6">Follow our journey</p>
                  <div className="flex space-x-4">
                    {[Linkedin, Twitter, Facebook, Instagram].map((Icon, i) => (
                      <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors">
                        <Icon className="w-5 h-5 text-white" />
                      </a>
                    ))}
                  </div>
               </div>
            </div>

            {/* Right: Form */}
            <div className="p-12 lg:p-16 bg-white flex flex-col justify-center">
              {isSubmitted ? (
                <div className="text-center space-y-8 animate-scale-in">
                  <div className="relative mx-auto w-24 h-24">
                    <div className="absolute inset-0 bg-green-100 rounded-full scale-100"></div>
                    <svg className="absolute inset-0 w-24 h-24 text-green-600 p-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" className="animate-checkmark" />
                    </svg>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-4xl font-bold text-slate-900 font-serif">Message Received!</h3>
                    <div className="flex items-center justify-center space-x-2 text-indigo-600 bg-indigo-50 px-4 py-2 rounded-full w-fit mx-auto">
                      <Bot className="w-5 h-5" />
                      <span className="text-sm font-bold uppercase tracking-wider">AI Impact Assistant Notified</span>
                    </div>
                    <p className="text-slate-500 max-w-sm mx-auto leading-relaxed">
                      Namaste! We've successfully received your message. Our team (and our Impact Assistant) are already reviewing your inquiry to provide you with the most relevant information.
                    </p>
                  </div>

                  <div className="pt-4">
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="text-slate-400 text-sm font-medium hover:text-indigo-600 transition-colors flex items-center justify-center mx-auto space-x-1"
                    >
                      <Repeat className="w-4 h-4" />
                      <span>Send another inquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-8">
                  <div className="space-y-2">
                    <h3 className="text-3xl font-bold font-serif text-slate-900">Send us a message</h3>
                    <p className="text-slate-500">Expect a response within 24 working hours.</p>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 uppercase tracking-wide">Full Name</label>
                        <input 
                          required
                          type="text" 
                          value={formState.name}
                          onChange={e => setFormState({...formState, name: e.target.value})}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all"
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 uppercase tracking-wide">Email Address</label>
                        <input 
                          required
                          type="email" 
                          value={formState.email}
                          onChange={e => setFormState({...formState, email: e.target.value})}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 uppercase tracking-wide">Subject</label>
                      <input 
                        required
                        type="text" 
                        value={formState.subject}
                        onChange={e => setFormState({...formState, subject: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all"
                        placeholder="Partnership, Volunteering, etc."
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 uppercase tracking-wide">Your Message</label>
                      <textarea 
                        required
                        rows={4}
                        value={formState.message}
                        onChange={e => setFormState({...formState, message: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all resize-none"
                        placeholder="How can we help you today?"
                      />
                    </div>
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-bold text-xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 active:scale-[0.98] transition-all flex items-center justify-center space-x-3"
                    >
                      {isSubmitting ? (
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      ) : (
                        <>
                          <span>Send Secure Message</span>
                          <Send className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
