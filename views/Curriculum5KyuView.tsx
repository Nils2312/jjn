import React from 'react';
import { Download, FileText } from 'lucide-react';
import { MarqueeText } from '../components/MarqueeText';

// Hjelpekomponent for de karakteristiske bakgrunnslinjene
const PageSectionGuides = ({ opacity = "opacity-[0.05]", showMiddle = false }: { opacity?: string, showMiddle?: boolean }) => {
  return (
    <div className={`absolute inset-0 pointer-events-none ${opacity} z-0`}>
      <div className="max-w-[1600px] mx-auto h-full px-6 md:px-12 lg:px-24 grid grid-cols-12 relative">
        {/* Linje 1: Venstre ytterkant */}
        <div className="col-span-1 border-l border-white h-full relative"></div>
        
        {/* Linje 2: Skillelinje (8/4 split) - vises kun hvis showMiddle er true */}
        {showMiddle ? (
          <div className="hidden lg:block col-span-7 border-r border-white h-full relative"></div>
        ) : (
          <div className="hidden lg:block col-span-7 h-full relative"></div>
        )}
        
        {/* Avstandsholder */}
        <div className="hidden lg:block lg:col-span-3 h-full relative"></div>
        
        {/* Linje 3: Høyre ytterkant */}
        <div className="col-span-1 lg:col-span-1 border-r border-white h-full relative"></div>
      </div>
    </div>
  );
};

export const Curriculum5KyuView: React.FC = () => {
  return (
    <div className="bg-[#0c0c0c] min-h-screen text-gray-200 relative overflow-hidden font-sans">
      
      {/* --- HERO --- */}
      <header className="relative pt-48 pb-20 border-b border-white/5 z-10 bg-[#0c0c0c]">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <span className="text-jjn-orange font-black tracking-[0.6em] uppercase text-[10px] mb-6 block animate-slide-in-left opacity-0">5. KYU / 黄帯</span>
          <h1 className="text-[8vw] 2xl:text-[120px] font-black uppercase text-white leading-none tracking-tighter animate-slide-in-bottom opacity-0 [animation-delay:200ms]">
            PENSUM TIL <span className="text-outline">5. KYU</span>
          </h1>
        </div>
      </header>

      {/* --- TOPP-SEKSJON: Graderingskrav og forventet ferdighetsnivå --- */}
      <section className="relative py-24 md:py-40 border-b border-white/5 bg-[#0c0c0c] animate-fade-in-up opacity-0 [animation-delay:450ms]">
        <PageSectionGuides opacity="opacity-5" showMiddle={true} />
        
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-center">
            
            {/* Tekstfelt (8 av 12 kolonner) */}
            <div className="lg:col-span-8 lg:pr-24 space-y-8">
              <div className="space-y-4">
                <span className="text-jjn-orange font-black tracking-[0.4em] uppercase text-[10px] block">01 / Intro</span>
                <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none">
                  Graderingskrav og forventet <br/><span className="text-outline">ferdighetsnivå</span>
                </h2>
              </div>

              <div className="space-y-8 text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-3xl">
                <p>
                I tillegg til konkrete fysiske krav er det viktig at du kan knyte ditt belte (Obi) med riktig knute.
                Samtidig er vi opptatt av at du viser god budoetikette i form av korrekte hilsninger mot både
                instruktører og dine kolleger på matta. Drakten du har på deg er ren, og du har påsydde JJN merker
                evt. også klubbens merker.
                </p>

                <div className="pt-6">
                  <button 
                    onClick={() => alert("Laster ned PDF...")}
                    className="group flex items-center gap-10 py-6 px-10 border-[1px] border-white/10 bg-transparent hover:border-jjn-orange transition-all duration-300 outline-none"
                  >
                    <div className="flex flex-col text-left">
                      <span className="text-gray-500 font-black uppercase text-[10px] tracking-[0.3em] mb-1 group-hover:text-jjn-orange/60 transition-colors">5_Kyu_Pensum_2021.pdf</span>
                      <span className="text-white font-black uppercase text-xl tracking-tighter group-hover:text-jjn-orange transition-colors">Last ned pensum</span>
                    </div>
                    <Download className="text-white/20 group-hover:text-jjn-orange transition-colors duration-300" size={28} />
                  </button>
                </div>
              </div>
            </div>

            {/* Bildefelt Desktop (4 av 12 kolonner) */}
            <div className="hidden lg:block lg:col-span-4 h-full pl-0">
              <div className="w-full aspect-[1/1.414] border-y border-r border-white/10 relative overflow-hidden shadow-2xl bg-[#1a1a1a]">
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center opacity-30">
                  <FileText size={80} strokeWidth={1} className="text-white mb-4" />
                  <span className="text-white font-black uppercase tracking-[0.4em] text-[10px]">Pensumkrav</span>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=800" 
                  alt="Pensum Dokument" 
                  className="w-full h-full object-cover grayscale brightness-50 contrast-125 hover:brightness-75 transition-all duration-700"
                />
              </div>
            </div>

            {/* Mobil-bilde */}
            <div className="lg:hidden w-full aspect-[1/1.414] border border-white/10 relative overflow-hidden my-12 shadow-2xl bg-[#1a1a1a]">
              <img 
                src="https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=800" 
                alt="Pensum Mobil" 
                className="w-full h-full object-cover grayscale brightness-50 contrast-125"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- DETALJERT PENSUM --- */}
      <section className="relative py-24 md:py-40 bg-[#0c0c0c]">
        {/* Ingen midtlinje her, kun ytterlinjer */}
        <PageSectionGuides opacity="opacity-[0.05]" showMiddle={false} />
        
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <div className="max-w-4xl mx-auto space-y-14">
            
            {/* 501 */}
            <div className="space-y-8">
              <h3 className="text-white font-black text-2xl uppercase tracking-widest leading-none">501. Grunnleggende tekniske elementer</h3>
              <ul className="list-none space-y-3 pl-0">
                {["Stående (rei).", "Klarposisjon (yoi).", "Guard posisjon (kamai)."].map((item, i) => (
                  <li key={i} className="flex items-center gap-5 text-white font-bold text-xl tracking-tight">
                    <div className="w-2 h-2 bg-jjn-orange shrink-0"></div> {item}
                  </li>
                ))}
              </ul>
              <div className="text-gray-400 text-lg font-light leading-relaxed space-y-6 pt-2">
                <p>
                  Når du hilser mot angriper, står du samlet med bena. Du bukker med blikket rettet mot angriper. Fra denne posisjonen setter du kroppen din i beredskap via det vi kaller en yoi posisjon. 
                  Hendene er knyttet foran deg, og du har skulder breddes avstand mellom dine føtter. Du har en viss spenning i kroppen.
                </p>
                <p>
                  Guard posisjonen indikerer at du er klar til å forsvare deg, og denne guarden har åpne hender. Du står i god stilling med god balanse og hendene dine er såpass høye at du dekker hodet.
                </p>
              </div>
            </div>

            {/* MELLOM-OVERSKRIFT FRA PDF */}
            <div>
              <h2 className="text-jjn-orange font-black text-3xl uppercase tracking-tighter">Forsvar mot ulike angrepsformer</h2>
            </div>

            {/* 502 */}
            <div className="space-y-8">
              <h3 className="text-white font-black text-2xl uppercase tracking-widest leading-none">502. Angriper dytter deg ....</h3>
              <ul className="list-none space-y-3 pl-0">
                {[
                  "Volt forover (kaiten mae ukemi). Fra stående til stående posisjon.",
                  "Volt bakover (kaiten ushiro ukemi). Fra stående til stående posisjon.",
                  "Ryggfall og sideveis fall (ushiro og yoko ukemi)."
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-5 text-white font-bold text-xl tracking-tight">
                    <div className="w-2 h-2 bg-jjn-orange shrink-0"></div> {item}
                  </li>
                ))}
              </ul>
              <p className="text-gray-400 text-lg font-light leading-relaxed pt-2">
                Det forventes at du mestrer volter under god kroppskontroll. For en litt mer behagelig Ju jitsu trening er det nødvendig at du føler kontroll over kroppen.
              </p>
            </div>

            {/* 503 */}
            <div className="space-y-8">
              <h3 className="text-white font-black text-2xl uppercase tracking-widest leading-none">503. Fra sitteposisjon (guard) blir du angrepet fra stående angriper ....</h3>
              <ul className="list-none space-y-3 pl-0">
                {[
                  "Beveg det rundt en angriper som slår og sparker mot deg. Beskytt deg, og bruk egne slag og spark for å holde angriper unna. Reguler avstand ved å legge deg ned i sideveis fall.",
                  "Målet må være å få kontroll og komme deg opp i guard. Teknisk oppgang (tachi agari), blir derfor en viktig teknikk i denne sammenheng."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-5 text-white font-bold text-xl tracking-tight">
                    <div className="w-2 h-2 bg-jjn-orange shrink-0 mt-[10px]"></div> {item}
                  </li>
                ))}
              </ul>
              <div className="text-gray-400 text-lg font-light leading-relaxed pt-2">
                <p>
                  Det forventes at du behersker overgangen fra sittende posisjon til stående posisjon flytende, og gjerne begge veier. Fra sitteposisjon bør du kunne fremvise rette slagteknikker, samt rette spark. Kan du i tillegg vise andre slag- og spark teknikker er dette en fordel.
                </p>
              </div>
            </div>

            {/* 504 */}
            <div className="space-y-8">
              <h3 className="text-white font-black text-2xl uppercase tracking-widest leading-none">504. Angriper slår et rett slag kombinasjon ....</h3>
              <ul className="list-none space-y-3 pl-0">
                {[
                  "Forflytning bakover med avledninger av slagene.",
                  "Svar med samme slagkombinasjon. Du kan også legge til hiza geri, og evt. rett spark (mae geri).",
                  "Kast med variasjon mellom hiki o toshi og o soto otoshi.",
                  "Kontrollgrep: ude hishigi hiza gatame i stående posisjon. Løft angriper opp på siden, ta et steg over og lås armen."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-5 text-white font-bold text-xl tracking-tight">
                    <div className="w-2 h-2 bg-jjn-orange shrink-0 mt-[10px]"></div> {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* PRAKTISK VISNING --- */}
            <h2 className="text-jjn-orange font-black text-3xl uppercase tracking-tighter">Praktisk visning og gjennomføring av en test</h2>

              
              <p className="text-gray-400 text-lg font-light leading-relaxed max-w-2xl">
                Testen starter med lett oppvarming. Deretter skal du vise de ulike teknikkene i en dynamisk serie som følger:
              </p>

              <div className="space-y-20">
                {/* Del 1 */}
                <div className="space-y-8">
                  <h4 className="text-white font-black text-xl uppercase tracking-widest leading-none">Del 1.</h4>
                  <ul className="list-none space-y-3 pl-0">
                {[
                  "Du starter vendt vekk fra angriper i guard. Angriper dytter deg bakfra, og du gjør en volt forover. Du må da komme deg opp i guard. Deretter gjør du en volt mot angriper igjen uten dytt.",
                  "Deretter dytter angriper deg forfra hvor du viser volt bakover, og du snur deg rundt og gjør samme volt mot angriper igjen.",
                  "Angriper vil da dytte deg forfra igjen, og du viser da ryggfall med teknisk oppgang.",
                  "Angriper vil deretter komme på deg igjen, og angripe deg med høyre og venstre slag. Du gjør forsvaret, kaster og viser kontrollgrep."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-5 text-white font-bold text-xl tracking-tight">
                    <div className="w-2 h-2 bg-jjn-orange shrink-0 mt-[10px]"></div> {item}
                  </li>
                ))}
              </ul>
                </div>

                {/* Del 2 */}
                <div className="space-y-8">
                  <h4 className="text-white font-black text-xl uppercase tracking-widest leading-none">Del 2.</h4>
                  <ul className="list-none space-y-3 pl-0">
                {[
                  "Du sitter i guard. Angriper holder pads (stor pute) og beveger seg rundt deg. I det angriper er nære deg viser du ulike slag og spark teknikker. Når du føler at du har riktig avstand kommer du deg opp i guard, via tachi agari."
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-5 text-white font-bold text-xl tracking-tight">
                    <div className="w-2 h-2 bg-jjn-orange shrink-0 mt-[10px]"></div> {item}
                  </li>
                ))}
              </ul>
                </div>
              </div>

              <div>
              <p className="text-gray-400 text-lg font-light leading-relaxed max-w-2xl">
              Del 1 er den viktigste delen ved en gradering. Det å kunne vise at du behersker rette slag teknisk bra i
              bevegelse med god balanse anser vi som viktig.
              </p>
              </div>

              {/* Signatur */}
              <div className="pt-16 text-gray-500 text-xs space-y-1 uppercase tracking-widest">
                <p className="text-white font-black text-sm mb-4">Lykke til</p>
                <p>Kyoshi</p>
                <p>Rune S. Henrichsen</p>
                <p>Juni 2021</p>
              </div>
            

          </div>
        </div>
      </section>

      <MarqueeText />
    </div>
  );
};