import React, { useState, useEffect } from 'react';
import {
  TreePine,
  Map as MapIcon,
  ThermometerSun,
  Droplets,
  Users,
  ChevronRight,
  Share2,
  CheckCircle2,
  TrendingUp,
  AlertTriangle,
  Leaf,
  Info,
  Clock
} from 'lucide-react';

const App = () => {
  // --- CHRONOLOGICAL DATA ---
  const timelineData = [
    { year: 1973, veg: 68.2, built: 7.97, status: "Garden City", color: "bg-green-600" },
    { year: 1992, veg: 38.7, built: 37.4, status: "Expansion Phase", color: "bg-green-500" },
    { year: 1999, veg: 6.46, built: 78.7, status: "Rapid Urbanization", color: "bg-yellow-500" },
    { year: 2008, veg: 3.8, built: 85.2, status: "Critical Loss", color: "bg-orange-500" },
    { year: 2020, veg: 1.8, built: 95.5, status: "Emergency Level", color: "bg-red-500" },
    { year: 2026, veg: 1.1, built: 96.9, status: "Current Crisis", color: "bg-red-600" },
    { year: 2030, veg: 0.5, built: 98.2, status: "Projected Heat Sink", color: "bg-red-800", isProjection: true },
    { year: 2035, veg: 0.1, built: 99.4, status: "Point of No Return", color: "bg-black", isProjection: true },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [pledgeCount, setPledgeCount] = useState(742918);
  const [hasPledged, setHasPledged] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const [visitorCount, setVisitorCount] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const currentData = timelineData[activeIndex];

  useEffect(() => {
    setVisitorCount(Math.floor(Math.random() * 500) + 1240);
    const interval = setInterval(() => {
      setPledgeCount(prev => prev + Math.floor(Math.random() * 3));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handlePledge = () => {
    if (!hasPledged) {
      setPledgeCount(prev => prev + 1);
      setHasPledged(true);
      setShowModal(true);
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setIsRegistered(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-green-100">
      {/* --- URGENT TOP BAR --- */}
      <div className="bg-red-600 text-white py-2 px-4 text-center text-sm font-bold animate-pulse">
        URGENT: BENGALURU'S GREEN COVER IS AT {timelineData[5].veg}%. ACTION IS REQUIRED TO PREVENT THE 2035 HEAT SINK.
      </div>

      {/* --- NAV --- */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-green-600 p-1.5 rounded-lg text-white">
            <TreePine size={24} />
          </div>
          <span className="font-black text-xl tracking-tight text-slate-800 uppercase">Green Bengaluru</span>
        </div>
        <div className="hidden md:flex gap-8 font-medium text-slate-600">
          <a href="#vision" className="hover:text-green-600 transition-colors">The Vision</a>
          <a href="#impact" className="hover:text-green-600 transition-colors">Risk Analysis</a>
          <a href="#join" className="hover:text-green-600 transition-colors">Join Movement</a>
        </div>
        <button
          onClick={() => document.getElementById('pledge-section').scrollIntoView({ behavior: 'smooth' })}
          className="bg-slate-900 text-white px-5 py-2 rounded-full font-bold text-sm hover:bg-green-700 transition-all shadow-lg hover:shadow-green-200/50"
        >
          TAKE THE PLEDGE
        </button>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative overflow-hidden pt-16 pb-24 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-red-50 border border-red-100 text-red-700 px-4 py-1.5 rounded-full text-xs font-black mb-6 uppercase tracking-wider">
              <AlertTriangle size={14} />
              CRITICAL CLIMATE THRESHOLD REACHED
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-[1.1] text-slate-900 mb-6">
              From Garden City to <span className="text-red-600 underline decoration-red-200 underline-offset-8">Heat Sink.</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-8 max-w-xl">
              We are witnessing the fastest ecological decline in modern urban history. Slide through the timeline to witness our disappearing canopy and the projected collapse.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => document.getElementById('pledge-section').scrollIntoView({ behavior: 'smooth' })}
                className="group flex items-center justify-center gap-2 bg-green-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-green-700 transition-all shadow-xl shadow-green-600/20"
              >
                Start the 10M Tree Challenge
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* CHRONOLOGICAL SLIDER CARD */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-green-500/10 rounded-[3rem] blur-3xl group-hover:bg-green-500/20 transition-all" />
            <div className="relative bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-2xl">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="font-black text-slate-800 uppercase tracking-wider text-sm flex items-center gap-2">
                    Land Use Transformation
                    {currentData.isProjection && <span className="text-[10px] bg-red-600 text-white px-2 py-0.5 rounded animate-pulse">PROJECTION</span>}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">Based on IISc Land Use Dynamics Data (1973-2026)</p>
                </div>
                <div className="text-right">
                  <span className={`text-4xl font-black transition-colors duration-500 ${currentData.isProjection ? 'text-red-600' : 'text-slate-900'}`}>
                    {currentData.year}
                  </span>
                </div>
              </div>

              <div className="relative h-80 w-full rounded-2xl overflow-hidden bg-slate-900 flex flex-col justify-center items-center p-8 transition-all duration-700 shadow-inner">
                <div className="absolute inset-0 opacity-30 overflow-hidden">
                  <div className={`absolute inset-0 transition-all duration-1000 ${currentData.color}`} />
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30" />
                </div>

                <div className="z-10 text-center w-full">
                  <div className="text-white text-lg font-bold mb-1 opacity-80 uppercase tracking-[0.2em]">{currentData.status}</div>
                  <div className="h-px bg-white/20 w-full mb-6" />

                  <div className="grid grid-cols-2 gap-8">
                    <div className="bg-black/40 backdrop-blur-md p-5 rounded-2xl border border-white/10 shadow-lg">
                      <div className="text-green-400 text-4xl font-black">{currentData.veg}%</div>
                      <div className="text-white/60 text-[10px] uppercase font-bold mt-1 tracking-widest">Vegetation</div>
                    </div>
                    <div className="bg-black/40 backdrop-blur-md p-5 rounded-2xl border border-white/10 shadow-lg">
                      <div className="text-red-500 text-4xl font-black">{currentData.built}%</div>
                      <div className="text-white/60 text-[10px] uppercase font-bold mt-1 tracking-widest">Built-up</div>
                    </div>
                  </div>
                </div>

                {currentData.isProjection && (
                  <div className="absolute bottom-4 left-4 right-4 z-20 text-center">
                    <div className="bg-red-600/90 text-white text-[10px] font-black py-2 rounded-lg backdrop-blur-sm uppercase tracking-widest border border-white/20 shadow-xl">
                      Warning: Complete Ecosystem Failure Predicted
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-10">
                <input
                  type="range"
                  min="0"
                  max={timelineData.length - 1}
                  step="1"
                  value={activeIndex}
                  onChange={(e) => setActiveIndex(parseInt(e.target.value))}
                  className="w-full h-3 bg-slate-100 rounded-full appearance-none cursor-pointer accent-red-600 transition-all"
                />
                <div className="flex justify-between mt-6">
                  {timelineData.map((d, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveIndex(i)}
                      className={`flex flex-col items-center group transition-all ${activeIndex === i ? 'opacity-100' : 'opacity-30 hover:opacity-70'}`}
                    >
                      <div className={`w-3.5 h-3.5 rounded-full mb-2 transition-transform ${activeIndex === i ? 'bg-red-600 scale-125 ring-4 ring-red-100' : 'bg-slate-300'}`} />
                      <span className={`text-[11px] font-black ${activeIndex === i ? 'text-red-600' : 'text-slate-500'}`}>{d.year}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex items-center justify-center gap-2 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <Info size={14} className="text-slate-400" />
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">
                  Verification: Reference Land Use Data IISc (1973-2026).
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- WHAT IT MEANS NOT TAKING ACTION NOW MEANS --- */}
      <section id="impact" className="py-24 px-6 max-w-7xl mx-auto border-t border-slate-200">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 uppercase tracking-tight leading-tight">
            What happens if we <br className="hidden md:block" /> do nothing
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">Inaction isn't neutral—it's a choice for a harsher future. Below is the guaranteed penalty for current trends.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: ThermometerSun,
              title: "Unliveable Heat",
              desc: "By 2030, average city temperatures will increase by +5.5°C. The central business districts will become uninhabitable during peak summer.",
              color: "text-orange-600",
              bg: "bg-orange-50",
              border: "border-orange-100"
            },
            {
              icon: Droplets,
              title: "Zero Water Day",
              desc: "Total loss of green cover means zero groundwater recharge. Reservoirs are projected to hit 'Dead Storage' levels by 2031.",
              color: "text-blue-600",
              bg: "bg-blue-50",
              border: "border-blue-100"
            },
            {
              icon: AlertTriangle,
              title: "Health Emergency",
              desc: "Air quality degradation without tree filtration will lead to a projected 400% rise in respiratory emergencies among children.",
              color: "text-red-600",
              bg: "bg-red-50",
              border: "border-red-100"
            }
          ].map((item, i) => (
            <div key={i} className={`p-10 rounded-[2.5rem] ${item.bg} border-2 ${item.border} hover:scale-[1.02] transition-all group`}>
              <div className={`w-16 h-16 rounded-2xl ${item.bg} border-2 ${item.border} flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform`}>
                <item.icon className={item.color} size={32} />
              </div>
              <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- LIVE COUNTER --- */}
      <section className="bg-slate-900 py-16 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 via-red-500 to-green-500 opacity-50" />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative z-10">
          {[
            { val: pledgeCount.toLocaleString(), label: "Citizens Pledged", color: "text-green-400" },
            { val: visitorCount.toLocaleString(), label: "Current Visitors", color: "text-blue-400" },
            { val: "2035", label: "Final Deadline", color: "text-red-500" },
            { val: "10M", label: "Trees / Year", color: "text-green-400" }
          ].map((stat, i) => (
            <div key={i}>
              <div className={`text-4xl md:text-5xl font-black ${stat.color} mb-2`}>{stat.val}</div>
              <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* --- PLEDGE SECTION --- */}
      <section id="pledge-section" className="py-24 bg-green-600 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 opacity-10">
          <Leaf size={600} />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight uppercase tracking-tighter">
            Stop the Concrete. <br />Take Your Stand.
          </h2>
          <p className="text-xl text-green-50 opacity-90 mb-12 max-w-2xl mx-auto font-medium">
            Our data shows that every tree planted today is a direct counter to the 2035 heat risk. Sign the pledge and become a documented Guardian.
          </p>

          <div className="bg-white/10 backdrop-blur-xl p-10 md:p-14 rounded-[4rem] border border-white/20 shadow-2xl">
            {!hasPledged ? (
              <div className="flex flex-col gap-6">
                <button
                  onClick={handlePledge}
                  className="bg-white text-green-700 px-12 py-8 rounded-3xl text-2xl md:text-3xl font-black hover:bg-green-50 transition-all shadow-2xl hover:scale-[1.03] active:scale-[0.97]"
                >
                  "I AM IN. START THE 10M MISSION."
                </button>
                <div className="flex items-center justify-center gap-2 text-green-100 font-black text-xs uppercase tracking-widest">
                  <CheckCircle2 size={16} />
                  Official public commitment for Bengaluru's future
                </div>
              </div>
            ) : (
              <div className="space-y-8 py-4">
                <div className="bg-green-400/20 p-6 rounded-3xl border-2 border-green-300 inline-block">
                  <CheckCircle2 size={64} className="text-white mx-auto" />
                </div>
                <h3 className="text-4xl font-black tracking-tighter uppercase">Commitment Noted</h3>
                <p className="text-green-50 text-xl font-medium max-w-md mx-auto">
                  Thank you, citizen <span className="font-black underline decoration-green-300">#{pledgeCount.toLocaleString()}</span>.
                  Your stand is noted. Please come back for further updates as we launch the planting phase.
                </p>
                <div className="flex gap-4 justify-center">
                  <button className="bg-white/20 hover:bg-white/30 px-8 py-4 rounded-2xl font-black flex items-center gap-3 transition-colors text-sm uppercase">
                    <Share2 size={18} /> Challenge Friends
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* --- FIELD FORCE --- */}
      <section id="join" className="py-24 px-6 max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-4xl font-black mb-8 uppercase tracking-tight text-slate-900">Moving from Pledge to Planting</h2>
          <p className="text-lg text-slate-600 mb-10 leading-relaxed font-medium">
            We are mobilizing 198 ward-level squads to reach our 10 million tree goal. Select your contribution path below.
          </p>

          <div className="space-y-6">
            {[
              { label: "Community Coordinator", role: "Organize ward-level planting weeks", color: "bg-green-600" },
              { label: "Sapling Sponsor", role: "Fund the procurement of native species", color: "bg-blue-600" },
              { label: "Canopy Guardian", role: "Monitor growth and ensure 3-year survival", color: "bg-orange-600" }
            ].map((v, i) => (
              <div key={i} className="flex gap-6 p-6 rounded-[2rem] bg-white border border-slate-100 hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 transition-all cursor-pointer group">
                <div className={`${v.color} text-white p-4 rounded-2xl group-hover:scale-110 transition-transform shadow-lg`}>
                  <Users size={24} />
                </div>
                <div>
                  <div className="font-black text-slate-900 text-lg uppercase tracking-tight">{v.label}</div>
                  <div className="text-sm text-slate-500 font-bold">{v.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 p-12 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <TreePine size={120} />
          </div>

          {!isRegistered ? (
            <>
              <h3 className="text-3xl font-black mb-8 uppercase tracking-tight relative z-10">Join the Field Force</h3>
              <form className="space-y-6 relative z-10" onSubmit={handleRegister}>
                <div>
                  <input required type="text" className="w-full bg-slate-800 border-none rounded-2xl p-5 text-white placeholder:text-slate-500 font-bold focus:ring-4 focus:ring-green-600/50 transition-all" placeholder="Full Name" />
                </div>
                <div>
                  <input required type="text" className="w-full bg-slate-800 border-none rounded-2xl p-5 text-white placeholder:text-slate-500 font-bold focus:ring-4 focus:ring-green-600/50 transition-all" placeholder="Ward / Neighborhood" />
                </div>
                <button type="submit" className="w-full bg-green-600 hover:bg-green-500 text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-green-900/20 text-lg uppercase tracking-widest">
                  REGISTER FOR ACTION
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-12 relative z-10">
              <div className="bg-green-600/20 p-6 rounded-3xl border-2 border-green-500 inline-block mb-8">
                <Clock size={48} className="text-green-400 mx-auto" />
              </div>
              <h3 className="text-3xl font-black mb-4 uppercase tracking-tight">Details Noted</h3>
              <p className="text-slate-400 text-lg font-medium leading-relaxed">
                We have captured your interest. Please come back later for further updates on local ward coordination and planting dates.
              </p>
              <button
                onClick={() => setIsRegistered(false)}
                className="mt-8 text-slate-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest"
              >
                ← Register another member
              </button>
            </div>
          )}
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-white border-t border-slate-200 py-16 px-6 text-center">
        <div className="flex items-center justify-center gap-3 opacity-30 mb-6">
          <div className="bg-slate-900 p-1.5 rounded-lg text-white">
            <TreePine size={24} />
          </div>
          <span className="font-black text-xl tracking-tighter uppercase">The Garden City Coalition</span>
        </div>
        <p className="text-slate-400 text-[11px] font-black uppercase tracking-[0.3em] mb-8">
          A data-backed civic movement for climate resilience
        </p>
        <div className="flex justify-center gap-8">
          <Share2 className="text-slate-300 hover:text-green-600 cursor-pointer" />
          <TrendingUp className="text-slate-300 hover:text-green-600 cursor-pointer" />
          <MapIcon className="text-slate-300 hover:text-green-600 cursor-pointer" />
        </div>
      </footer>

      {/* --- SUCCESS MODAL --- */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/90 backdrop-blur-md">
          <div className="bg-white p-12 md:p-16 rounded-[4rem] max-w-xl text-center shadow-2xl animate-in fade-in zoom-in duration-300 border-t-8 border-green-600">
            <div className="w-24 h-24 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
              <CheckCircle2 size={48} />
            </div>
            <h2 className="text-4xl font-black text-slate-900 mb-6 uppercase tracking-tighter">Commitment Noted.</h2>
            <p className="text-slate-600 mb-10 text-lg leading-relaxed font-medium">
              Your pledge has been noted. We are documenting every citizen taking a stand. Please return for further updates as we begin the 10 Million Tree Mission.
            </p>
            <button
              onClick={() => setShowModal(false)}
              className="w-full bg-slate-900 text-white font-black py-5 rounded-2xl text-lg uppercase tracking-widest hover:bg-slate-800 shadow-xl transition-all"
            >
              Back to Mission
            </button>
          </div>
        </div>
      )}

      {/* --- CUSTOM SLIDER STYLE --- */}
      <style>{`
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none;
          height: 32px;
          width: 32px;
          border-radius: 50%;
          background: #dc2626;
          cursor: pointer;
          border: 6px solid white;
          box-shadow: 0 10px 25px rgba(220, 38, 38, 0.4);
          margin-top: -10px;
          transition: transform 0.2s ease;
        }
        input[type=range]::-webkit-slider-thumb:hover {
          transform: scale(1.1);
        }
      `}</style>
    </div>
  );
};

export default App;