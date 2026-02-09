import React from 'react';
import { Button } from '../components/Button';
import { MarqueeText } from '../components/MarqueeText';

/* =========================================
   GRID GUIDES (8/4 split)
   ========================================= */
const CustomGridGuides = ({ opacity = 'opacity-[0.03]' }: { opacity?: string }) => {
  return (
    <div className={`absolute inset-0 pointer-events-none ${opacity} z-0`}>
      <div className="max-w-[1600px] mx-auto h-full px-6 md:px-12 lg:px-24 grid grid-cols-2 lg:grid-cols-12">
        {/* Venstre ytterkant */}
        <div className="border-l border-white h-full relative" />

        {/* Midtlinje etter kolonne 8 */}
        <div className="hidden lg:block lg:col-span-7 h-full border-r border-white" />
        <div className="hidden lg:block lg:col-span-3 h-full" />

        {/* Høyre ytterkant */}
        <div className="border-r border-white h-full relative" />
      </div>
    </div>
  );
};

/* =========================================
   FACEBOOK PAGE EMBED (interaktiv plugin)
   ========================================= */
type FacebookPageEmbedProps = {
  pageUrl: string; // f.eks "https://www.facebook.com/JuJitsuNorge/"
  height?: number; // px
  tabs?: string; // typisk "timeline" (kan også være "timeline,events" hvis støttet)
  smallHeader?: boolean;
  hideCover?: boolean;
  showFacepile?: boolean;
};

const FacebookPageEmbed: React.FC<FacebookPageEmbedProps> = ({
  pageUrl,
  height = 640,
  tabs = 'timeline',
  smallHeader = true,
  hideCover = false,
  showFacepile = false,
}) => {
  // NB: width kan være en "hint" for facebook, men vi bruker w-full på iframe.
  const src =
    'https://www.facebook.com/plugins/page.php' +
    `?href=${encodeURIComponent(pageUrl)}` +
    `&tabs=${encodeURIComponent(tabs)}` +
    `&width=${encodeURIComponent('500')}` +
    `&height=${encodeURIComponent(String(height))}` +
    `&small_header=${smallHeader ? 'true' : 'false'}` +
    `&adapt_container_width=true` +
    `&hide_cover=${hideCover ? 'true' : 'false'}` +
    `&show_facepile=${showFacepile ? 'true' : 'false'}`;

  return (
    <div className="w-full bg-[#121212] border border-white/10 flex flex-col h-full shadow-2xl overflow-hidden">
      <div className="p-6 border-b border-white/5 bg-[#1a1a1a]">
        <h4 className="text-xs font-black text-white uppercase tracking-widest">Ju Jitsu Norge</h4>
        <span className="text-[9px] text-gray-500 uppercase tracking-tighter">Facebook / live feed</span>
      </div>

      <div className="flex-grow">
        <iframe
          title="Ju Jitsu Norge Facebook Page"
          src={src}
          className="w-full"
          style={{ height }}
          scrolling="no"
          frameBorder={0}
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        />
      </div>

      <div className="p-6 bg-transparent border-t border-white/5">
        <a
          href={pageUrl}
          target="_blank"
          rel="noreferrer"
          className="block w-full py-4 border border-white/10 text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 hover:text-jjn-orange hover:border-jjn-orange transition-all text-center"
        >
          Åpne Facebook-siden
        </a>
      </div>
    </div>
  );
};

/* =========================================
   EVENTS VIEW
   ========================================= */
export const EventsView: React.FC = () => {
  return (
    <div className="bg-[#0c0c0c] min-h-screen text-gray-200 relative overflow-hidden font-sans">
      {/* --- HERO --- */}
      <header className="relative pt-48 pb-20 border-b border-white/5 z-10 bg-[#0c0c0c]">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <span className="text-jjn-orange font-black tracking-[0.6em] uppercase text-[10px] mb-6 block animate-slide-in-left opacity-0">
            Kalender / イベント
          </span>
          <h1 className="text-[8vw] 2xl:text-[120px] font-black uppercase text-white leading-none tracking-tighter whitespace-nowrap animate-slide-in-bottom opacity-0 [animation-delay:200ms]">
            ARRANGE<span className="text-outline">MENTER</span>
          </h1>
        </div>
      </header>

      {/* --- SECTION 1: SOSIALE MEDIER (8/4 SPLIT) --- */}
      <section className="relative py-24 md:py-40 border-b border-white/5 bg-[#0c0c0c] animate-fade-in-up opacity-0 [animation-delay:450ms]">
        <CustomGridGuides opacity="opacity-5" />

        <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-start">
            {/* Tekstfelt (8 av 12 kolonner) */}
            <div className="lg:col-span-8 lg:pr-24 space-y-12">
              <div className="space-y-8">
                <span className="text-jjn-orange font-black tracking-[0.4em] uppercase text-[10px] mb-4 block">
                  Oppdateringer / ニュース
                </span>
                <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none">
                  FØLG OSS PÅ <br />
                  <span className="text-outline">FACEBOOK</span>
                </h2>
                <div className="space-y-8 text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-2xl">
                  <p className="text-white font-medium text-2xl tracking-tight leading-tight">
                    Vi bruker Facebook som vår primære kanal for løpende oppdateringer og invitasjoner.
                  </p>
                  <p>
                    For å sikre at du får med deg alle kommende arrangementer, treningssamlinger og nyheter fra klubbene,
                    anbefaler vi å følge vår offisielle Facebook-side. Her legger vi ut informasjon fortløpende om alt fra
                    samlinger til graderinger.
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <Button
                  variant="outline"
                  onClick={() => window.open('https://www.facebook.com/JuJitsuNorge/?locale=nb_NO', '_blank')}
                >
                  Åpne Facebook-siden
                </Button>
              </div>
            </div>

            {/* Facebook Page Plugin (4 av 12 kolonner) */}
            <div className="mt-16 lg:mt-0 lg:col-span-4 h-full flex items-stretch">
              <FacebookPageEmbed
                pageUrl="https://www.facebook.com/JuJitsuNorge/?locale=nb_NO"
                height={680}
                tabs="timeline"
                smallHeader
                hideCover={false}
                showFacepile={false}
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 2: SOMMERLEIR (8/4 SPLIT) --- */}
      <section className="relative py-24 md:py-40 border-b border-white/5 bg-[#050505] animate-fade-in-up opacity-0 [animation-delay:600ms]">
        <CustomGridGuides opacity="opacity-5" />

        <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-center">
            {/* Tekstfelt (8 av 12 kolonner) */}
            <div className="lg:col-span-8 lg:pr-24 space-y-12">
              <div className="space-y-8">
                <span className="text-jjn-orange font-black tracking-[0.4em] uppercase text-[10px] mb-4 block">
                  Høydepunkt / 夏合宿
                </span>
                <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none">
                  SOMMER
                  <br />
                  <span className="text-outline">LEIREN</span>
                </h2>
                <div className="space-y-8 text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-2xl">
                  <p className="text-white font-medium text-2xl tracking-tight leading-tight">
                    Årets viktigste samling for både store og små.
                  </p>
                  <p>
                    Sommerleiren er ju jitsu-året sitt store høydepunkt. Her samles klubber fra hele landet for en uke
                    med intensiv trening, graderinger og ikke minst et fantastisk sosialt fellesskap som strekker seg
                    over flere generasjoner.
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <Button variant="primary" onClick={() => window.open('https://sommerleir.no', '_blank')}>
                  Gå til sommerleir.no
                </Button>
              </div>
            </div>

            {/* Bilde (4 av 12 kolonner) */}
            <div className="mt-16 lg:mt-0 lg:col-span-4">
              <div className="aspect-[3/4] border border-white/10 relative overflow-hidden group shadow-2xl w-full">
                <img
                  src="https://images.unsplash.com/photo-1517438476312-10d79c077509?q=80&w=1200&auto=format&fit=crop"
                  alt="Sommerleir Trening"
                  className="w-full h-full object-cover grayscale brightness-[0.3] contrast-125 group-hover:scale-105 transition-all duration-[2000ms]"
                />
                <div className="absolute inset-0 bg-jjn-orange/5 mix-blend-overlay" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarqueeText />
    </div>
  );
};