
import React from 'react';
import { ChevronRight } from 'lucide-react';
import { MarqueeText } from '../components/MarqueeText';

export const ClubsView: React.FC = () => {
  const mainClubs = [
    {
      city: "Bærum",
      name: "Bærum Ju Jitsuklubb",
      url: "https://bjjk.no/next/p/70213/hjem",
      img: "/images/klubb1.jpg" 
    },
    {
      city: "Grenland",
      name: "Grenland Ju Jitsu",
      url: "https://www.gjj.no/",
      img: "https://images.unsplash.com/photo-1585537884613-1a9bcd024983?q=80&w=800"
    },
    {
      city: "Oslo",
      name: "Høst IF Ju Jitsu",
      url: "https://www.facebook.com/hadbjergjujitsu",
      img: "https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=800"
    },
    {
      city: "Malvik",
      name: "Malvik Ju Jitsu Klubb",
      url: "https://mjjk.no/",
      img: "https://images.unsplash.com/photo-1517438476312-10d79c077509?q=80&w=800"
    },
    {
      city: "Oslo",
      name: "Oslo Ju Jitsuklubb",
      url: "https://www.facebook.com/OsloJuJitsuklubb/?locale=nb_NO",
      img: "https://images.unsplash.com/photo-159967100542-907e96e98c09?q=80&w=800"
    },
    {
      city: "Oslo",
      name: "Sentrum Kampsport",
      url: "https://www.sentrumkampsport.no/",
      img: "https://images.unsplash.com/photo-1552072092-7f9b8d63efcb?q=80&w=800"
    },
    {
      city: "Sogndal",
      name: "Sogndal Ju Jitsuklubb",
      url: "https://www.facebook.com/profile.php?id=100066888734517",
      img: "https://images.unsplash.com/photo-1594220088219-03c005b41315?q=80&w=800"
    },
    {
      city: "Trondheim",
      name: "Trondheim Ju Jitsuklubb",
      url: "https://trondheimjujitsu.no/",
      img: "https://images.unsplash.com/photo-1518619491930-37f2756fb864?q=80&w=800"
    },
    {
      city: "Ålesund",
      name: "Ålesund Ju Jitsuklubb",
      url: "https://www.aajj.no/",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800"
    }
  ];
  const partnerClubs = [
    {
      name: "Haugesund Ju-Jutsuklubb",
      url: "https://www.hjjk.no/next/p/72681/hjem",
      img: "https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=800"
    },
    {
      name: "Tønsberg Ju Jitsuklubb",
      url: "https://www.tbgjjk.no/",
      img: "https://images.unsplash.com/photo-1517438476312-10d79c077509?q=80&w=800"
    },
    {
      name: "Sandar Ju Jitsuklubb",
      url: "https://sandaril.no/Kampsport/jujitsu/",
      img: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=800"
    }
  ];

  return (
    <div className="bg-[#0c0c0c] min-h-screen text-gray-200 relative overflow-hidden">
      
      {/* --- INNHOLD MED GUIDER --- */}
      <div className="relative">
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] z-0">
          <div className="absolute left-8 md:left-12 inset-y-0 w-px bg-white"></div>
          <div className="absolute right-8 md:right-12 inset-y-0 w-px bg-white"></div>
        </div>

        {/* --- HERO --- */}
        <header className="relative pt-48 pb-20 border-b border-white/5 z-10 bg-[#0c0c0c]">
          <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24">
            <span className="text-jjn-orange font-black tracking-[0.6em] uppercase text-[10px] mb-6 block animate-slide-in-left opacity-0">
              Våre Dojos / 道場
            </span>
            <h1 className="text-[8vw] 2xl:text-[120px] font-black uppercase text-white leading-none tracking-tighter whitespace-nowrap animate-slide-in-bottom opacity-0 [animation-delay:200ms]">
              FINN DIN <span className="text-outline">KLUBB</span>
            </h1>
          </div>
        </header>

        {/* --- MAIN CLUBS GRID SECTION --- */}
        <section className="relative py-24 md:py-40 bg-[#0c0c0c] animate-fade-in-up opacity-0 [animation-delay:450ms]">
          <div className="absolute inset-0 pointer-events-none opacity-5">
            <div className="max-w-[1600px] mx-auto h-full px-6 md:px-12 lg:px-24 flex justify-between">
              <div className="w-px h-full bg-white"></div>
              <div className="w-px h-full bg-white hidden lg:block"></div>
              <div className="w-px h-full bg-white hidden lg:block"></div>
              <div className="w-px h-full bg-white"></div>
            </div>
          </div>

          <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-white/10 relative z-10">
              {mainClubs.map((club, idx) => (
                <div 
                  key={idx} 
                  className="group relative bg-transparent transition-all duration-500 border-r border-b border-white/10 overflow-hidden flex flex-col h-full cursor-pointer"
                  onClick={() => window.open(club.url, '_blank')}
                >
                  <div className="p-8 pb-6 flex flex-col">
                    <div className="aspect-[4/3] overflow-hidden border border-white/5 mb-8 relative">
                      <img 
                        src={club.img} 
                        alt={club.name} 
                        className="w-full h-full object-cover brightness-90 grayscale-0 transition-transform duration-700 group-hover:scale-100"
                      />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tighter group-hover:text-jjn-orange transition-colors duration-300">
                        {club.name}
                      </h3>
                    </div>
                  </div>
                  <div className="mt-auto">
                    <div className="w-full py-6 px-8 border-t border-white/10 flex items-center justify-start gap-4 transition-all duration-300 outline-none text-left bg-transparent">
                      <span className="text-gray-500 font-black uppercase text-[10px] tracking-[0.25em] transition-colors duration-300 group-hover:text-jjn-orange">
                        Besøk nettside
                      </span>
                      <ChevronRight size={14} className="text-gray-600 transition-all duration-300 group-hover:text-jjn-orange group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- PARTNER CLUBS SECTION --- */}
        <section className="relative py-24 md:py-40 bg-[#050505] border-t border-white/5 animate-fade-in-up opacity-0 [animation-delay:600ms]">
          <div className="absolute inset-0 pointer-events-none opacity-5">
            <div className="max-w-[1600px] mx-auto h-full px-6 md:px-12 lg:px-24 flex justify-between">
              <div className="w-px h-full bg-white"></div>
              <div className="w-px h-full bg-white hidden lg:block"></div>
              <div className="w-px h-full bg-white hidden lg:block"></div>
              <div className="w-px h-full bg-white"></div>
            </div>
          </div>

          <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
            <div className="mb-20">
              <span className="text-jjn-orange font-black tracking-[0.4em] uppercase text-[10px] mb-4 block">Samarbeidspartnere / 協力</span>
              <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none">
                VÅRE <span className="text-outline">SAMARBEIDSKLUBBER</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-white/10 relative z-10">
              {partnerClubs.map((club, idx) => (
                <div 
                  key={idx} 
                  className="group relative bg-transparent transition-all duration-500 border-r border-b border-white/10 overflow-hidden flex flex-col h-full cursor-pointer"
                  onClick={() => window.open(club.url, '_blank')}
                >
                  <div className="p-8 pb-6 flex flex-col">
                    <div className="aspect-[4/3] overflow-hidden border border-white/5 mb-8 relative">
                      <img 
                        src={club.img} 
                        alt={club.name} 
                        className="w-full h-full object-cover brightness-75 grayscale contrast-125 transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-100"
                      />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tighter group-hover:text-jjn-orange transition-colors duration-300">
                        {club.name}
                      </h3>
                    </div>
                  </div>
                  <div className="mt-auto">
                    <div className="w-full py-6 px-8 border-t border-white/10 flex items-center justify-start gap-4 transition-all duration-300 outline-none text-left bg-transparent">
                      <span className="text-gray-500 font-black uppercase text-[10px] tracking-[0.25em] transition-colors duration-300 group-hover:text-jjn-orange">
                        Besøk nettside
                      </span>
                      <ChevronRight size={14} className="text-gray-600 transition-all duration-300 group-hover:text-jjn-orange group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <MarqueeText />
    </div>
  );
};
