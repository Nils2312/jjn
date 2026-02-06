import React from 'react';
import { MarqueeText } from '../components/MarqueeText';

// Tilpasset hjelpekomponent for bakgrunnsguidene som støtter 8/4 split og viser ytre linjer på mobil
const CustomGridGuides = ({ opacity = "opacity-[0.03]" }: { opacity?: string }) => {
  return (
    <div className={`absolute inset-0 pointer-events-none ${opacity} z-0`}>
      <div className="max-w-[1600px] mx-auto h-full px-6 md:px-12 lg:px-24 grid grid-cols-2 lg:grid-cols-12">
        {/* Venstre ytterkant - Synlig på alle skjermstørrelser */}
        <div className="border-l border-white h-full relative"></div>
        
        {/* Midtlinje og avstandsholder for desktop (8/4 split) */}
        <div className="hidden lg:block lg:col-span-7 h-full border-r border-white"></div>
        <div className="hidden lg:block lg:col-span-3 h-full"></div>
        
        {/* Høyre ytterkant - Synlig på alle skjermstørrelser */}
        <div className="border-r border-white h-full relative"></div>
      </div>
    </div>
  );
};

export const MeaningOfJuJitsuView: React.FC = () => {
  return (
    <div className="bg-[#0c0c0c] min-h-screen text-gray-200 relative overflow-hidden font-sans">
      
      {/* --- HERO --- */}
      <header className="relative pt-48 pb-20 border-b border-white/5 z-10 bg-[#0c0c0c]">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <span className="text-jjn-orange font-black tracking-[0.6em] uppercase text-[10px] mb-6 block animate-slide-in-left opacity-0">Etymologi / 語源</span>
          <h1 className="text-[7vw] 2xl:text-[100px] font-black uppercase text-white leading-[0.9] tracking-tighter animate-slide-in-bottom opacity-0 [animation-delay:200ms]">
            BETYDNINGEN <br/><span className="text-outline">AV NAVNET</span>
          </h1>
        </div>
      </header>

      {/* --- HOVEDINNHOLD --- */}
      <section className="relative py-24 md:py-40 border-b border-white/5 bg-[#0c0c0c] animate-fade-in-up opacity-0 [animation-delay:450ms]">
        <CustomGridGuides opacity="opacity-5" />
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-start">
            
            {/* Tekst Kolonne (8 av 12) */}
            <div className="lg:col-span-8 lg:pr-24 space-y-12 order-2 lg:order-1 mt-16 lg:mt-0">
              <div className="space-y-8 text-gray-400 text-lg md:text-xl font-light leading-relaxed">
                
                <div className="mb-12">
                  <span className="text-jjn-orange font-black tracking-[0.4em] uppercase text-[10px] mb-4 block">Terminologi / 用語</span>
                  <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
                    JU JITSU <span className="text-outline">ELLER YAWARA</span>
                  </h2>
                </div>

                <p className="text-white font-medium text-2xl md:text-3xl tracking-tight leading-tight">
                  Betydningen av ordet ju jitsu eller yawara
                </p>

                <p>
                  Fra et historisk og filosofisk perspektiv har mange bøker forsøkt å forklare betydningen av ordene <span className="italic">ju jutsu</span> og <span className="italic">yawara</span>. Her fokuserer vi på en språklig og terminologisk forklaring.
                </p>

                <p>
                  Ordet <span className="italic">ju jutsu</span> har gjennom tidene blitt skrevet på mange måter: ju jutsu, jiu-jitsu, ju jitsu, jyu-jutsu, yawara, yawara-jutsu, osv. På japansk skrives ordet <span className="font-bold text-1xl mx-1">柔術</span> med kanji, de logografiske tegnene japanerne har hentet fra Kina.
                </p>

                <div className="space-y-6">
                  <p className="text-white font-medium">Flere faktorer forklarer variasjonene i skrivemåte:</p>
                  <ul className="space-y-4">
                    <li className="flex gap-4 items-start">
                      <div className="w-1.5 h-1.5 md:w-1.5 md:h-1.5 bg-jjn-orange shrink-0 mt-[11px]"></div>
                      <span>Det har historisk vært ulike metoder for å overføre japanske tegn til det latinske alfabetet.</span>
                    </li>
                    <li className="flex gap-4 items-start">
                      <div className="w-1.5 h-1.5 md:w-1.5 md:h-1.5 bg-jjn-orange shrink-0 mt-[11px]"></div>
                      <span>Ordet ble skrevet på forskjellige måter i Japan, avhengig av tid og kontekst (ju jutsu, yawara-jutsu, osv.).</span>
                    </li>
                  </ul>
                </div>

                <p>
                  Kanji-tegn kan ha flere uttaler, avhengig av om de står alene eller i sammensatte ord.
                </p>

                <ul className="space-y-8">
                  <li className="flex gap-4 items-start">
                  <div className="w-1.5 h-1.5 md:w-1.5 md:h-1.5 bg-jjn-orange shrink-0 mt-[12px]"></div>
                    <span>
                      Tegnet <span className="font-bold">柔</span> uttales som <span className="italic">ju</span> når det inngår i sammensatte ord, og som <span className="italic">yawara</span> når det står alene. Tegnet brukes også i ord som <span className="font-bold">柔らかい</span> (yawarakai), som betyr «myk», der de siste tegnene er <span className="italic">hiragana</span>, det japanske fonetiske skriftsystemet.
                    </span>
                  </li>
                  <li className="flex gap-4 items-start">
                  <div className="w-1.5 h-1.5 md:w-1.5 md:h-1.5 bg-jjn-orange shrink-0 mt-[12px]"></div>
                    <span>
                      Tegnet <span className="font-bold">術</span> uttales <span className="italic">jutsu</span> og betyr «teknikk», «kunst» eller «metode». Det inngår i mange ord, for eksempel <span className="italic">gijutsu</span> (teknikk/teknologi).
                    </span>
                  </li>
                </ul>

                <p className="text-white font-medium text-xl md:text-2xl pt-4">
                  Sammen utgjør <span className="font-bold">柔術</span> ju jutsu, ofte oversatt som <span className="italic">«myk teknikk»</span>. Ordet betegner både teknikk og prinsippet om å bruke fleksibilitet i kamp, snarere enn ren kraft.
                </p>

                <p>
                  I middelalderen var <span className="italic">yawara</span> den vanligste betegnelsen, parallelt med ju jutsu. Begge ordene uttrykker prinsippet om mykhet eller fleksibilitet. Over tid ble <span className="italic">ju jutsu</span> den standardiserte termen, mens <span className="italic">yawara</span> i dag hovedsakelig brukes historisk eller i tradisjonelle manualer.
                </p>

                <p>
                  <span className="italic">Ju</span> refererer ikke bare til fysisk fleksibilitet, men også til mental og strategisk smidighet. På norsk kan det sammenlignes med uttrykket «å vike for å vinne», det vil si å møte motstand med tilpasning i stedet for rå kraft.
                </p>

                <div className="pt-10 space-y-8">
                  <h3 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tighter">
                    Distinksjonen mellom <span className="text-outline">jutsu og do</span>
                  </h3>
                  <p>
                    Det er viktig å skille mellom <span className="font-medium">jutsu (術)</span> og <span className="font-medium">do (道)</span>:
                  </p>
                  <ul className="space-y-6">
                    <li className="flex gap-4 items-start">
                      <div className="w-1.5 h-1.5 md:w-1.5 md:h-1.5 bg-jjn-orange shrink-0 mt-[12px]"></div>
                      <span><span className="italic">Jutsu</span> betegner teknikker med praktisk bruk, ofte i kamp.</span>
                    </li>
                    <li className="flex gap-4 items-start">
                      <div className="w-1.5 h-1.5 md:w-1.5 md:h-1.5 bg-jjn-orange shrink-0 mt-[12px]"></div>
                      <span><span className="italic">Do</span> betegner en filosofisk vei eller disiplin, som kombinerer fysisk, mental og moralsk utvikling. Tegnet <span className="font-medium">道</span> uttales <span className="italic">michi</span> når det står alene og <span className="italic">do</span> når det inngår i sammensatte ord.</span>
                    </li>
                  </ul>
                </div>

                <p className="text-gray-400">
                  I moderne Japan kjenner man først og fremst til ju jutsu, mens variasjoner som jiu-jitsu hovedsakelig er vestlige tolkninger av uttalen.
                </p>

              </div>
            </div>

            {/* Kanji Kolonne (4 av 12) - Vertikal tekst */}
            <div className="lg:col-span-4 order-1 lg:order-2 sticky top-40 flex flex-col items-center justify-start py-12 lg:py-0">
               <div className="flex flex-col items-center gap-12 lg:gap-20 opacity-5 select-none pointer-events-none group-hover:opacity-10 transition-opacity">
                  <span className="text-[18vw] lg:text-[12rem] font-black text-white leading-none">柔</span>
                  <span className="text-[18vw] lg:text-[12rem] font-black text-white leading-none">術</span>
               </div>
            </div>

          </div>
        </div>
      </section>

      <MarqueeText />
    </div>
  );
};