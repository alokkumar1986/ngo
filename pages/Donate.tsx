
import React, { useState } from 'react';
import { CreditCard, Heart, ShieldCheck, Zap, Package, GraduationCap } from 'lucide-react';

const Donate: React.FC = () => {
  const [amount, setAmount] = useState('500');
  const [frequency, setFrequency] = useState<'once' | 'monthly'>('once');

  const tiers = [
    { value: '500', icon: Zap, label: 'Small Help', impact: 'Supports 1 child education' },
    { value: '2000', icon: Package, label: 'Care Pack', impact: 'Nutrition for 1 family' },
    { value: '5000', icon: GraduationCap, label: 'Scholarship', impact: 'Annual school fees' },
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          <div className="space-y-8">
            <div className="bg-indigo-600 p-8 rounded-3xl text-white">
              <h1 className="text-4xl font-bold font-serif mb-4">Empower a life today.</h1>
              <p className="text-indigo-100 text-lg">Your contribution directly fuels our initiatives on the ground. We ensure 90% of every rupee reaches the final beneficiary.</p>
            </div>
            
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-900">Why Donate?</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: ShieldCheck, title: "80G Tax Exemption", desc: "Get tax benefits on all donations." },
                  { icon: Heart, title: "Direct Impact", desc: "Track where your money is spent." },
                  { icon: CreditCard, title: "Secure Payments", desc: "Encrypted checkout via Razorpay." },
                  { icon: Zap, title: "Immediate Effect", desc: "Urgent relief for disaster zones." }
                ].map((item, i) => (
                  <div key={i} className="flex space-x-4 p-4 bg-white rounded-2xl border border-slate-100">
                    <item.icon className="w-6 h-6 text-indigo-600 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">{item.title}</h4>
                      <p className="text-xs text-slate-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 sticky top-32">
            <div className="flex bg-slate-100 p-1 rounded-xl mb-8">
              <button 
                onClick={() => setFrequency('once')}
                className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${frequency === 'once' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'}`}
              >
                One-time
              </button>
              <button 
                onClick={() => setFrequency('monthly')}
                className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${frequency === 'monthly' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500'}`}
              >
                Monthly Gift
              </button>
            </div>

            <div className="space-y-6 mb-8">
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Select Amount (INR)</p>
              <div className="grid grid-cols-3 gap-3">
                {tiers.map((tier) => (
                  <button
                    key={tier.value}
                    onClick={() => setAmount(tier.value)}
                    className={`p-4 rounded-xl border-2 transition-all text-center ${amount === tier.value ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-slate-100 hover:border-slate-200'}`}
                  >
                    <tier.icon className="w-6 h-6 mx-auto mb-2 opacity-50" />
                    <span className="block font-bold">₹{tier.value}</span>
                  </button>
                ))}
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">₹</span>
                <input 
                  type="number" 
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Other amount"
                  className="w-full bg-slate-100 py-4 px-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 font-bold"
                />
              </div>
              <div className="p-4 bg-orange-50 rounded-xl border border-orange-100">
                <p className="text-sm text-orange-800 font-medium">
                  {tiers.find(t => t.value === amount)?.impact || `This custom amount will provide vital support to our most urgent programs.`}
                </p>
              </div>
            </div>

            <button className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-bold text-xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 active:scale-[0.98] transition-all">
              Proceed to Donate
            </button>
            
            <p className="text-center text-xs text-slate-400 mt-6 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 mr-1 text-green-500" />
              100% Secure Checkout • PCI DSS Compliant
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Donate;
