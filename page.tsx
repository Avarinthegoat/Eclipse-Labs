import React, { useState } from 'react';
import { Layout, Code, Zap, Globe, Download, Shield, Menu, X } from 'lucide-react';

export default function EclipseLabs() {
  const [view, setView] = useState('landing'); // 'landing' or 'dashboard'
  const [tier, setTier] = useState('FREE'); // Toggle for demo purposes

  // UI Components for the Dashboard
  const SidebarItem = ({ icon: Icon, label, active = false }) => (
    <div className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition ${active ? 'bg-[#7b2cbf]/20 text-[#9d4edd]' : 'hover:bg-white/5 text-gray-400'}`}>
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </div>
  );

  if (view === 'dashboard') {
    return (
      <div className="flex h-screen bg-[#050505] text-white font-sans">
        {/* SIDEBAR */}
        <aside className="w-64 border-r border-white/10 bg-gradient-to-b from-[#10002b] to-[#050505] p-6 flex flex-col">
          <div className="flex items-center gap-2 mb-10 cursor-pointer" onClick={() => setView('landing')}>
            <div className="w-8 h-8 bg-[#7b2cbf] rounded-full blur-[2px]"></div>
            <h1 className="text-xl font-bold tracking-tighter italic">ECLIPSE <span className="text-[#7b2cbf]">LABS</span></h1>
          </div>
          <nav className="space-y-2 flex-1">
            <SidebarItem icon={Layout} label="Projects" active />
            <SidebarItem icon={Code} label="Editor" />
            <SidebarItem icon={Globe} label="Deployments" />
            <SidebarItem icon={Shield} label="Security" />
          </nav>
          <div className={`p-4 rounded-xl border ${tier === 'PRO' ? 'border-[#7b2cbf] bg-[#7b2cbf]/10' : 'border-white/10 bg-white/5'}`}>
            <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">Current Plan</p>
            <p className="font-bold text-sm">{tier} VERSION</p>
            {tier === 'FREE' && <button className="mt-3 text-xs text-[#9d4edd] font-bold underline">Upgrade to Pro</button>}
          </div>
        </aside>

        {/* WORKSPACE */}
        <main className="flex-1 flex flex-col">
          <header className="h-16 border-b border-white/10 flex items-center justify-between px-8 bg-[#0a0a0a]">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>projects</span> <span className="text-gray-600">/</span> <span className="text-white font-mono">main.js</span>
            </div>
            <div className="flex gap-4">
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm transition">
                <Download size={16} /> Download
              </button>
              <button className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-bold transition ${tier === 'PRO' ? 'bg-[#7b2cbf] hover:shadow-[0_0_20px_rgba(123,44,191,0.4)]' : 'bg-gray-800 cursor-not-allowed text-gray-500'}`}>
                <Zap size={16} /> {tier === 'PRO' ? 'Host Live' : 'Host (Pro Only)'}
              </button>
            </div>
          </header>
          <div className="flex-1 bg-[#050505] p-8 font-mono text-sm">
            <div className="text-[#9d4edd] opacity-50 mb-4">// Welcome to the Eclipse Labs IDE</div>
            <div className="text-white">
              <span className="text-pink-500">function</span> <span className="text-blue-400">deployApp</span>() {'{'} <br/>
              &nbsp;&nbsp;<span className="text-gray-400">console</span>.<span className="text-yellow-300">log</span>(<span className="text-green-400">"Eclipse Labs is live!"</span>);<br/>
              {'}'}
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#7b2cbf] overflow-x-hidden">
      {/* LANDING PAGE NAV */}
      <nav className="flex justify-between items-center p-8 max-w-7xl mx-auto relative z-20">
        <h1 className="text-2xl font-bold tracking-tighter italic">ECLIPSE <span className="text-[#7b2cbf]">LABS</span></h1>
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
          <a href="#" className="hover:text-white transition">Features</a>
          <a href="#" className="hover:text-white transition">Pricing</a>
          <a href="#" className="hover:text-white transition">Docs</a>
        </div>
        <button onClick={() => setView('dashboard')} className="bg-[#7b2cbf] px-6 py-2.5 rounded-full font-bold hover:bg-[#9d4edd] transition shadow-[0_0_20px_rgba(123,44,191,0.3)]">
          Open Dashboard
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 px-4">
        {/* COLLIDING COLOURS EFFECT */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#3c096c] rounded-full blur-[150px] opacity-30"></div>
        <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-[#9d4edd] rounded-full blur-[150px] opacity-20"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-block px-4 py-1.5 mb-6 border border-[#7b2cbf]/30 bg-[#7b2cbf]/10 rounded-full text-[#9d4edd] text-xs font-bold tracking-widest uppercase">
            Beta Access Now Open
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight tracking-tight">
            CODE FAST. <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9d4edd] to-[#3c096c]">HOST FASTER.</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto mb-12">
            The next generation of developer tools. Write code in the cloud and deploy to the edge with one click. 
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => {setTier('FREE'); setView('dashboard')}} className="bg-white text-black px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-200 transition">
              Get Started Free
            </button>
            <button onClick={() => {setTier('PRO'); setView('dashboard')}} className="border border-white/10 bg-white/5 px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition">
              Go Pro
            </button>
          </div>
        </div>
      </section>

      {/* PRICING PREVIEW */}
      <section className="py-20 max-w-5xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-8 rounded-3xl bg-[#0a0a0a] border border-white/5 hover:border-[#7b2cbf]/30 transition">
            <h3 className="text-2xl font-bold mb-2">Free</h3>
            <p className="text-gray-500 mb-6">For individual hobbyists.</p>
            <div className="text-4xl font-bold mb-6">$0</div>
            <ul className="space-y-4 text-gray-400 mb-8">
              <li className="flex items-center gap-2">✅ Web-based IDE</li>
              <li className="flex items-center gap-2">✅ Public Repositories</li>
              <li className="flex items-center gap-2">✅ Code Downloads</li>
              <li className="flex items-center gap-2 text-gray-600">❌ Live Hosting</li>
            </ul>
          </div>
          <div className="p-8 rounded-3xl bg-[#0a0a0a] border-2 border-[#7b2cbf] relative">
            <div className="absolute top-4 right-4 bg-[#7b2cbf] text-[10px] font-bold px-2 py-1 rounded">MOST POPULAR</div>
            <h3 className="text-2xl font-bold mb-2">Pro</h3>
            <p className="text-gray-500 mb-6">For professional devs.</p>
            <div className="text-4xl font-bold mb-6">$15 <span className="text-sm text-gray-500">/mo</span></div>
            <ul className="space-y-4 text-gray-400 mb-8">
              <li className="flex items-center gap-2">✅ Everything in Free</li>
              <li className="flex items-center gap-2">✅ Unlimited Private Repos</li>
              <li className="flex items-center gap-2 text-[#9d4edd]">✅ One-Click Hosting</li>
              <li className="flex items-center gap-2">✅ Custom Domains</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
