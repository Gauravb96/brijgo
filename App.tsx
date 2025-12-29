
import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldCheck, 
  Search, 
  UserPlus, 
  Camera, 
  MapPin, 
  Star, 
  Smartphone, 
  ArrowRight, 
  X, 
  Check, 
  Upload, 
  Briefcase, 
  Mail, 
  Phone, 
  Download, 
  Printer,
  ChevronLeft,
  QrCode,
  Image as ImageIcon,
  User,
  Sparkles
} from 'lucide-react';
import { Brijer, Language } from './types';
import { translations } from './translations';

const STORAGE_KEY = 'brijgo_local_identity';

export default function App() {
  const [view, setView] = useState<'HOME' | 'REGISTER' | 'EXPLORE' | 'CARD'>('HOME');
  const [lang, setLang] = useState<Language>('EN');
  const [myProfile, setMyProfile] = useState<Brijer | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    skill: '',
    area: '',
    exp: '',
    photo: '',
    portfolio: [] as string[]
  });

  const t = translations[lang];

  // Load existing profile from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setMyProfile(JSON.parse(saved));
    }
  }, []);

  const handlePhotoCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photo: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePortfolioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setFormData(prev => ({ 
            ...prev, 
            portfolio: [...prev.portfolio, reader.result as string].slice(0, 3) 
          }));
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const newBrijer: Brijer = {
      id: 'BRJ-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      name: formData.name,
      nameHindi: formData.name, // Simplified for demo
      skills: [formData.skill],
      skillsHindi: [formData.skill],
      area: formData.area,
      areaHindi: formData.area,
      photoUrl: formData.photo || 'https://picsum.photos/seed/default/200/200',
      rating: 5.0,
      reviewCount: 0,
      distance: '0 km',
      verification: { phone: true, aadhaar: false, selfie: true, status: 'VERIFIED' },
      joinedDate: new Date().toLocaleDateString(),
      isActive: true,
      yearsExperience: Number(formData.exp),
      portfolioUrls: formData.portfolio,
      history: []
    };
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newBrijer));
    setMyProfile(newBrijer);
    setView('CARD');
  };

  const MockBrijers: Brijer[] = [
    {
      id: 'BRJ-ELEC882',
      name: 'Rajesh Kumar',
      nameHindi: 'राजेश कुमार',
      skills: ['Electrician', 'Home Repair'],
      skillsHindi: ['इलेक्ट्रीशियन'],
      area: 'HSR Layout, Bengaluru',
      areaHindi: 'एचएसआर लेआउट',
      photoUrl: 'https://picsum.photos/seed/p1/200/200',
      rating: 4.8,
      reviewCount: 156,
      distance: '1.2 km',
      verification: { phone: true, aadhaar: true, selfie: true, status: 'VERIFIED' },
      joinedDate: 'Jan 2024',
      isActive: true,
      yearsExperience: 8,
      history: []
    },
    {
      id: 'BRJ-YOGA101',
      name: 'Priya Sharma',
      nameHindi: 'प्रिया शर्मा',
      skills: ['Yoga Trainer', 'Wellness'],
      skillsHindi: ['योग ट्रेनर'],
      area: 'Indiranagar, Bengaluru',
      areaHindi: 'इंदिरानगर',
      photoUrl: 'https://picsum.photos/seed/p2/200/200',
      rating: 4.9,
      reviewCount: 89,
      distance: '3.4 km',
      verification: { phone: true, aadhaar: true, selfie: true, status: 'VERIFIED' },
      joinedDate: 'Mar 2024',
      isActive: true,
      yearsExperience: 5,
      history: []
    }
  ];

  const filteredBrijers = [...(myProfile ? [myProfile] : []), ...MockBrijers].filter(b => 
    b.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    b.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // --- View Components ---

  const ProfessionalCard = ({ brijer }: { brijer: Brijer }) => (
    <div className="relative w-full max-w-sm aspect-[1.586/1] rounded-[1.5rem] card-gradient p-6 text-white shadow-2xl overflow-hidden group select-none ring-1 ring-white/20">
      {/* Holographic Chip and Branding */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute inset-0 hologram-effect opacity-30 pointer-events-none"></div>
      
      <div className="relative h-full flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-500/30 p-1.5 rounded-lg border border-white/20">
              <ShieldCheck size={20} className="text-emerald-400" />
            </div>
            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] leading-none text-indigo-200">Brijgo Verified</h4>
              <p className="text-[8px] font-bold text-white/50 mt-1 uppercase">Digital Trust ID</p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <h2 className="text-xl font-black italic tracking-tighter opacity-80">Brijgo.</h2>
            <div className="bg-amber-400/20 px-2 py-0.5 rounded-md border border-amber-400/30 mt-1">
               <p className="text-[10px] font-black text-amber-400">Score: {brijer.rating}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-5 my-2">
           <div className="relative">
             <img src={brijer.photoUrl} className="w-20 h-20 rounded-2xl object-cover border-2 border-white/20 shadow-lg" />
             <div className="absolute -bottom-1 -right-1 bg-emerald-500 rounded-lg p-1 border-2 border-[#1e1b4b]">
                <Check size={10} className="text-white" strokeWidth={4} />
             </div>
           </div>
           <div className="flex-1">
              <h3 className="text-2xl font-black tracking-tight leading-tight">{brijer.name}</h3>
              <p className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest mt-1">{brijer.skills[0]}</p>
              <div className="flex items-center gap-1 mt-1 text-white/60">
                <MapPin size={10} />
                <span className="text-[9px] font-medium truncate max-w-[120px]">{brijer.area}</span>
              </div>
           </div>
        </div>

        <div className="pt-2 border-t border-white/10 flex justify-between items-end">
           <div className="space-y-0.5">
              <p className="text-[8px] font-black text-white/40 uppercase tracking-widest">ID Number</p>
              <code className="text-[11px] font-bold tracking-[0.2em]">{brijer.id}</code>
           </div>
           <div className="bg-white p-1 rounded-lg">
              <QrCode size={36} className="text-slate-900" />
           </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white flex flex-col relative">
      
      {/* Header */}
      <header className="px-6 py-5 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-40 border-b border-slate-50 no-print">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('HOME')}>
          <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-100">
            <ShieldCheck size={20} strokeWidth={3} />
          </div>
          <h1 className="text-2xl font-black tracking-tighter text-slate-900">Brijgo.</h1>
        </div>
        <button 
          onClick={() => setLang(lang === 'EN' ? 'HI' : 'EN')} 
          className="text-[10px] font-black uppercase bg-slate-100 px-4 py-2 rounded-2xl border border-slate-200"
        >
          {lang === 'EN' ? 'हिन्दी' : 'English'}
        </button>
      </header>

      <main className="flex-1 overflow-y-auto">
        
        {view === 'HOME' && (
          <div className="p-8 space-y-12 animate-in fade-in duration-500">
            <div className="space-y-4 pt-4">
              <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-tight">
                Verified Trust for India's <span className="text-indigo-600">Skills.</span>
              </h2>
              <p className="text-lg text-slate-500 font-medium">Create your professional identity and let local customers find you instantly.</p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              <button 
                onClick={() => setView('REGISTER')}
                className="group relative overflow-hidden bg-slate-900 p-8 rounded-[2.5rem] text-left text-white shadow-2xl transition-all active:scale-95"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="flex justify-between items-start mb-6">
                  <div className="bg-white/10 p-4 rounded-[1.5rem] backdrop-blur-md">
                    <UserPlus size={32} className="text-indigo-400" />
                  </div>
                  <ArrowRight size={24} className="text-white/40 group-hover:translate-x-2 transition-transform" />
                </div>
                <h3 className="text-2xl font-black mb-2">Become a Brijer</h3>
                <p className="text-white/60 font-medium text-sm">Generate your digital pro ID card in 2 minutes.</p>
              </button>

              <button 
                onClick={() => setView('EXPLORE')}
                className="group relative overflow-hidden bg-white border-2 border-slate-100 p-8 rounded-[2.5rem] text-left shadow-xl transition-all active:scale-95"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="bg-indigo-50 p-4 rounded-[1.5rem]">
                    <Search size={32} className="text-indigo-600" />
                  </div>
                  <ArrowRight size={24} className="text-slate-200 group-hover:translate-x-2 transition-transform" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">Find a Brijer</h3>
                <p className="text-slate-500 font-medium text-sm">Discover verified professionals in your local area.</p>
              </button>
            </div>

            {myProfile && (
              <div className="bg-indigo-50/50 border-2 border-indigo-100 p-6 rounded-[2rem] flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img src={myProfile.photoUrl} className="w-14 h-14 rounded-2xl object-cover ring-2 ring-white" />
                  <div>
                    <h4 className="font-black text-slate-900">{myProfile.name}</h4>
                    <p className="text-xs font-bold text-indigo-600 uppercase">Your Active Profile</p>
                  </div>
                </div>
                <button onClick={() => setView('CARD')} className="p-3 bg-white rounded-xl shadow-sm text-indigo-600">
                  <Smartphone size={20} />
                </button>
              </div>
            )}
          </div>
        )}

        {view === 'REGISTER' && (
          <div className="p-6 space-y-8 animate-in slide-in-from-right-10 duration-300">
            <button onClick={() => setView('HOME')} className="flex items-center gap-2 text-slate-500 font-black text-xs uppercase tracking-widest">
              <ChevronLeft size={16} /> Back to Home
            </button>
            
            <div className="space-y-2">
              <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Identity Studio</h2>
              <p className="text-slate-500 font-medium">Let's create your professional identity.</p>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-6 pb-20">
              <div className="flex flex-col items-center gap-4 bg-slate-50 p-8 rounded-[2.5rem] border-2 border-dashed border-slate-200 relative overflow-hidden group">
                {formData.photo ? (
                  <img src={formData.photo} className="w-32 h-32 rounded-[2.5rem] object-cover ring-8 ring-white shadow-xl" />
                ) : (
                  <div className="w-32 h-32 bg-white rounded-[2.5rem] flex items-center justify-center text-slate-300 shadow-sm">
                    <User size={48} />
                  </div>
                )}
                <label className="bg-slate-900 text-white px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest cursor-pointer shadow-xl flex items-center gap-2">
                  <Camera size={16} /> Take Live Photo
                  <input type="file" accept="image/*" capture="user" onChange={handlePhotoCapture} className="hidden" required />
                </label>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Full Name</label>
                  <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="As per Aadhaar" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-5 font-bold outline-none focus:border-indigo-600 transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Mobile Number</label>
                  <input required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="+91 00000 00000" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-5 font-bold outline-none focus:border-indigo-600 transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Primary Skill</label>
                  <input required value={formData.skill} onChange={e => setFormData({...formData, skill: e.target.value})} placeholder="e.g. Electrician, Painter, Cook" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-5 font-bold outline-none focus:border-indigo-600 transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Work Area</label>
                    <input required value={formData.area} onChange={e => setFormData({...formData, area: e.target.value})} placeholder="HSR Layout" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-5 font-bold outline-none focus:border-indigo-600 transition-all" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Exp (Years)</label>
                    <input type="number" required value={formData.exp} onChange={e => setFormData({...formData, exp: e.target.value})} placeholder="5" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-5 font-bold outline-none focus:border-indigo-600 transition-all" />
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                 <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest px-2">Work Portfolio (Optional)</h4>
                 <div className="flex gap-4">
                    {formData.portfolio.map((img, i) => (
                      <div key={i} className="w-20 h-20 rounded-2xl bg-slate-100 border-2 border-slate-100 overflow-hidden shadow-sm">
                        <img src={img} className="w-full h-full object-cover" />
                      </div>
                    ))}
                    {formData.portfolio.length < 3 && (
                      <label className="w-20 h-20 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 flex items-center justify-center text-slate-400 cursor-pointer hover:bg-slate-100 transition-colors">
                        <Upload size={20} />
                        <input type="file" multiple accept="image/*" onChange={handlePortfolioUpload} className="hidden" />
                      </label>
                    )}
                 </div>
              </div>

              <button type="submit" className="w-full bg-indigo-600 text-white font-black py-6 rounded-[2rem] shadow-xl shadow-indigo-100 flex items-center justify-center gap-3 active:scale-95 transition-all">
                Generate Professional ID <Sparkles size={20} />
              </button>
            </form>
          </div>
        )}

        {view === 'EXPLORE' && (
          <div className="p-6 space-y-8 animate-in slide-in-from-left-10 duration-300">
            <button onClick={() => setView('HOME')} className="flex items-center gap-2 text-slate-500 font-black text-xs uppercase tracking-widest">
              <ChevronLeft size={16} /> Back to Home
            </button>
            
            <div className="space-y-4">
              <div className="relative group">
                <Search size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search skills (Cook, Tutor...)" 
                  className="w-full bg-white border-2 border-slate-100 rounded-[1.75rem] py-5 pl-14 pr-6 font-bold shadow-sm focus:border-indigo-600 transition-all outline-none" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 pb-20">
              {filteredBrijers.map(b => (
                <div key={b.id} onClick={() => { setMyProfile(b); setView('CARD'); }} className="bg-white border-2 border-slate-100 rounded-[2.5rem] p-6 flex items-center gap-6 cursor-pointer hover:shadow-xl hover:border-indigo-100 transition-all">
                  <div className="relative">
                    <img src={b.photoUrl} className="w-20 h-20 rounded-[1.75rem] object-cover ring-4 ring-slate-50" />
                    <div className="absolute -bottom-1 -right-1 bg-emerald-500 p-1.5 rounded-xl border-4 border-white">
                      <Check size={10} className="text-white" strokeWidth={4} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <h3 className="font-black text-slate-900 text-lg">{b.name}</h3>
                      <div className="flex items-center gap-1 text-[11px] font-black text-amber-600">
                        <Star size={12} fill="currentColor" /> {b.rating}
                      </div>
                    </div>
                    <div className="flex gap-2 mb-2">
                       {b.skills.map(s => <span key={s} className="text-[9px] font-black bg-slate-100 text-slate-500 px-2.5 py-1 rounded-lg uppercase tracking-wider">{s}</span>)}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold">
                       <MapPin size={10} /> {b.area}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === 'CARD' && myProfile && (
          <div className="p-8 space-y-12 animate-in zoom-in duration-300 flex flex-col items-center">
            <button onClick={() => setView('HOME')} className="self-start flex items-center gap-2 text-slate-500 font-black text-xs uppercase tracking-widest no-print">
              <ChevronLeft size={16} /> Back to Home
            </button>

            <div className="space-y-4 text-center no-print">
               <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Your Digital Trust ID</h2>
               <p className="text-slate-500 font-medium">This card is saved locally on your device.</p>
            </div>

            <ProfessionalCard brijer={myProfile} />

            <div className="w-full space-y-4 no-print">
               <button onClick={() => window.print()} className="w-full bg-slate-900 text-white font-black py-6 rounded-[2.5rem] flex items-center justify-center gap-4 shadow-2xl active:scale-95 transition-all">
                 <Printer size={24} /> Print Identity Card
               </button>
               <div className="grid grid-cols-2 gap-4">
                  <button onClick={() => setView('REGISTER')} className="bg-white border-2 border-slate-100 text-slate-900 font-black py-5 rounded-[2rem] flex items-center justify-center gap-3 active:scale-95 transition-all">
                    <ImageIcon size={20} /> Edit Info
                  </button>
                  <button className="bg-white border-2 border-slate-100 text-slate-900 font-black py-5 rounded-[2rem] flex items-center justify-center gap-3 active:scale-95 transition-all">
                    <Download size={20} /> Download
                  </button>
               </div>
            </div>

            <div className="bg-slate-50 rounded-[2.5rem] p-10 w-full space-y-8 no-print">
               <div className="flex items-center gap-4 text-indigo-600">
                  <Sparkles size={24} />
                  <h4 className="font-black tracking-tight text-xl">Trust Benefits</h4>
               </div>
               <div className="space-y-4">
                  {[
                    "Verified Skill Identity",
                    "Local Customer Visibility",
                    "Direct Job Inquiries",
                    "Verified Trust Score"
                  ].map((benefit, i) => (
                    <div key={i} className="flex items-center gap-4">
                       <div className="w-6 h-6 rounded-lg bg-emerald-500 flex items-center justify-center text-white">
                         <Check size={14} strokeWidth={4} />
                       </div>
                       <p className="font-bold text-slate-700">{benefit}</p>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        )}

      </main>

      {/* Persistent Bottom Nav (Simplified) */}
      {view !== 'REGISTER' && (
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md h-24 px-12 flex items-center justify-between z-50 bg-white/90 backdrop-blur-2xl border-t border-slate-50 no-print">
          <button onClick={() => setView('HOME')} className={`flex flex-col items-center gap-2 transition-all ${view === 'HOME' ? 'text-indigo-600 scale-110' : 'text-slate-400'}`}>
            <Sparkles size={22} strokeWidth={view === 'HOME' ? 3 : 2} />
            <span className="text-[10px] font-black uppercase tracking-widest">Home</span>
          </button>
          <button onClick={() => setView('EXPLORE')} className={`flex flex-col items-center gap-2 transition-all ${view === 'EXPLORE' ? 'text-indigo-600 scale-110' : 'text-slate-400'}`}>
            <Search size={22} strokeWidth={view === 'EXPLORE' ? 3 : 2} />
            <span className="text-[10px] font-black uppercase tracking-widest">Find</span>
          </button>
          <button 
            onClick={() => myProfile ? setView('CARD') : setView('REGISTER')} 
            className={`flex flex-col items-center gap-2 transition-all ${view === 'CARD' ? 'text-indigo-600 scale-110' : 'text-slate-400'}`}
          >
            <Smartphone size={22} strokeWidth={view === 'CARD' ? 3 : 2} />
            <span className="text-[10px] font-black uppercase tracking-widest">My ID</span>
          </button>
        </nav>
      )}

      {/* Hidden Print Content */}
      <div className="hidden print-only p-8 text-center bg-white min-h-screen">
         <h1 className="text-2xl font-black mb-8">Brijgo Official Identity</h1>
         <div className="flex justify-center mb-8">
            <ProfessionalCard brijer={myProfile || MockBrijers[0]} />
         </div>
         <p className="text-sm text-slate-400 max-w-xs mx-auto">This identity is verified by Brijgo Trust Networks. Valid only when scanned via the Brijgo mobile application.</p>
      </div>
    </div>
  );
}
