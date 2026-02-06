import React from 'react';
import { MarqueeText } from '../components/MarqueeText';

// Hjelpekomponent for de 3 karakteristiske linjene (ytre venstre, midt/skille, ytre høyre)
const HistoryGridGuides = ({ opacity = "opacity-[0.05]" }: { opacity?: string }) => {
  return (
    <div className={`absolute inset-0 pointer-events-none ${opacity} z-0`}>
      <div className="max-w-[1600px] mx-auto h-full px-6 md:px-12 lg:px-24 grid grid-cols-2 lg:grid-cols-12">
        {/* Linje 1: Venstre ytterkant */}
        <div className="border-l border-white h-full relative"></div>
        
        {/* Linje 2: Skillet mellom tekst (8) og bilder (4) */}
        <div className="hidden lg:block lg:col-span-7 h-full border-r border-white"></div>
        
        {/* Avstandsholder for bildekolonne */}
        <div className="hidden lg:block lg:col-span-3 h-full"></div>
        
        {/* Linje 3: Høyre ytterkant */}
        <div className="border-r border-white h-full relative"></div>
      </div>
    </div>
  );
};

// Fleksibel bildekomponent som tar inn en egendefinert aspect-ratio klasse
const HistoryImage = ({ src, alt, aspectClass = "aspect-[1/1.414]", className = "" }: { src: string; alt: string; aspectClass?: string; className?: string }) => (
  <div className={`w-full ${aspectClass} border border-white/10 relative overflow-hidden shadow-2xl bg-[#1a1a1a] ${className}`}>
    <img 
      src={src} 
      alt={alt} 
      className="w-full h-full object-cover grayscale brightness-50 contrast-125 hover:brightness-75 transition-all duration-700"
    />
    <div className="absolute inset-0 bg-jjn-orange/5 mix-blend-overlay" />
  </div>
);

export const HistoryNorwayView: React.FC = () => {
  return (
    <div className="bg-[#0c0c0c] min-h-screen text-gray-200 relative overflow-hidden font-sans">
      
      {/* --- HERO --- */}
      <header className="relative pt-48 pb-16 border-b border-white/5 z-10 bg-[#0c0c0c]">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <span className="text-jjn-orange font-black tracking-[0.6em] uppercase text-[10px] mb-6 block animate-slide-in-left opacity-0">Arkiv / 歴史</span>
          <h1 className="text-[7vw] 2xl:text-[100px] font-black uppercase text-white leading-[0.9] tracking-tighter animate-slide-in-bottom opacity-0 [animation-delay:200ms]">
            HISTORIEN <br/><span className="text-outline">I NORGE</span>
          </h1>
        </div>
      </header>

      {/* --- DEL 1: PIONÉRTIDEN --- */}
      <section className="relative py-24 md:py-40 border-b border-white/5 bg-[#0c0c0c]">
        <HistoryGridGuides />
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            
            {/* Tekstfelt */}
            <div className="lg:col-span-8 lg:pr-24 space-y-12">
              <div className="mb-12">
                <span className="text-jjn-orange font-black tracking-[0.4em] uppercase text-[10px] mb-4 block">Pionértiden / 伝統</span>
                <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
                  JU JITSU <span className="text-outline">TIL NORGE</span>
                </h2>
              </div>

              <div className="space-y-8 text-gray-400 text-lg md:text-xl font-light leading-relaxed">
                <p className="text-white font-medium">Ju jitsu er den første orientalske kampformen som presenteres i vesten, også i Norge.</p>
                <p>
                Lenge før både karate og judo blir kjent, introduseres ju jitsu til landet av politimannen
                Haakon Schønning. Han underviser ju jitsu ved «S tatens Politiskole» allerede
                fra 1929. I 1931 gir Schønning ut boka: «Selvforsvar, jiu-Jitsu og Politigrep», som kommer ut
                i flere opplag. Erfaring fra arten hentet han fra bl.a. «Shangai Municipal Police» under W.E
                Fairburn, og trening i Japan rundt 1930. Fairburn hadde bl.a. bodd og studert ju jitsu i Japan
                og England, mest Shinnoshindo ryu, og han startet senere sitt eget system som han kalte
                «defendu».
                </p>
                
                {/* Mobil-bilde 1 */}
                <HistoryImage 
                  className="lg:hidden my-8"
                  aspectClass="aspect-[1/1.414]" 
                  src="/images/historie1.png" 
                  alt="Haakon Schønning" 
                />

                <p>
                  Schønning demonstrerte også ju jitsu for den franske politiskolen. Dette var i
                  1934, samtidig som han tjenestegjorde i La Garde Republicaine. Schønning var en svært
                  anerkjent og respektabel politimann i mange år før krigen. Under krigen, og etter krigen ble
                  han utsatt for beskyldninger om landssvik og tiltalt for disse forholdene. Han ble etter hvert
                  frifunnet for disse anklagene. Etter denne tiden sier kilder at han aldri ble seg selv igjen, og
                  Schønning døde våren 1950.
                  Kunnskapen som Schønning ervervet seg, ble fortsatt formidlet og trent ved politiskolen i
                  50-60 og 70 årene.
                </p>
                <p>
                I 1946 kommer en ny person inn som instruktør ved politiskolen, John Slaaten.
                Han skal ha vært kompani Linge soldat under den annen verdenskrig, og ble en ledende
                skikkelse innenfor både arrestasjonsteknikk og kroppsøving. I 1970 utgir Slaaten
                «politigrep» som er en manual i arrestasjonsteknikk, selvforsvar og kroppsøvingsøvelser.
                Denne bygger helt og holdent på Schønnings ideer og bøker.
                Manualen var i bruk i undervisningsøyemed helt frem til 1975.
                </p>

                {/* Mobil-bilde 2 */}
                <HistoryImage 
                  className="lg:hidden my-8"
                  aspectClass="aspect-[4/3]" 
                  src="/images/historie2.jpg" 
                  alt="Politi Ju Jitsu Trening" 
                />

                <p>
                I 1982 kommer judo inn som
                pensum på politiskolen, og erstatter de fleste av de teknikkene og ideene som Schønning
                innførte.
                </p>
                <p>
                I Sverige ble Ju jitsu systematisert i moderne form på 60-tallet. Men også der hadde det vært
                tidligere trening av ju jitsu, gjennom bla. bøkene til Viking Cronholm. I tillegg hadde major
                Einar Thunander avholdt brevkurs innen fysisk trening og ju jitsu, og han underviste fra
                1938-1961 ved politiskolen i Stockholm. Allerede før krigen hadde det etter sigende vært
                treningssamlinger i ju jitsu i Sverige.
                </p>
              </div>
            </div>

            {/* Bildefelt Desktop */}
            <div className="hidden lg:flex lg:col-span-4 flex-col gap-16 mt-64 items-center lg:items-stretch">
              <HistoryImage 
                aspectClass="aspect-[1/1.414]" 
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800" 
                alt="Haakon Schønning" 
              />
              <HistoryImage 
                aspectClass="aspect-[4/3]" 
                src="https://images.unsplash.com/photo-1517438476312-10d79c077509?q=80&w=800" 
                alt="Politi Ju Jitsu Trening" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- DEL 2: SAM MELBERG --- */}
      <section className="relative py-24 md:py-40 border-b border-white/5 bg-[#050505]">
        <HistoryGridGuides opacity="opacity-[0.08]" />
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            
            {/* Tekstfelt */}
            <div className="lg:col-span-8 lg:pr-24 space-y-12">
              <div className="mb-12">
                <span className="text-jjn-orange font-black tracking-[0.4em] uppercase text-[10px] mb-4 block">Krigsårene / 試練</span>
                <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
                  SAM <span className="text-outline">MELBERG</span>
                </h2>
              </div>

              <div className="space-y-8 text-gray-400 text-lg md:text-xl font-light leading-relaxed">
                <p>
                Før utbruddet av 2. verdenskrig i Norge startet Sam Melberg med ju jitsu.
                Han hadde lært ju jitsu/militær nærstrid i Tyskland før krigen, og hadde trent ju jitsu for en
                japaner på besøk i Norge. Det er også kjent at han bl.a. var involvert i motstandsbevegelsen
                Milorg, og trening av denne i perioden 1941-42 (muligens også utover dette). I 1942 gir han
                ut en lærebok om sin jiu- jitsu sammen med sin yngre bror Håkon Melberg. De første
                organiserte tilfellene av instruksjon foregår så tidlig som 1940 i Halden, idet som het
                Arbeidersamfunnets bryteklubb. Disse lokalene var ledig grunnet norsk idrettsboikott i
                forhold til tyskerne. I 1943 flytter han til Oslo, og starter trening i 1949 i Meieribolagets gård
                på Carl Berner i Oslo.
                </p>

                {/* Mobil-bilde */}
                <HistoryImage 
                  className="lg:hidden my-8"
                  aspectClass="aspect-square" 
                  src="https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=800" 
                  alt="Sam Melberg Arkiv" 
                />

                <p>
                Høsten 1950 flytter Melberg til Bislet Bad og kaller driften Sam Melberg institutt. Treningen
                foregår mer som en «helseklubb», hvor det foregår styrketrening i tillegg til regelmessig kurs
                i ju jitsu.
                </p>
                <p>
                Under arbeidet med Milorg treffer Melberg Henrik Lundh, som er den store judopioneren i
                Norge. Lundh trener ju jitsu sammen med Melberg, som så starter med judo i 1947. Begge
                trener ved Bislet bad, og der ble judoaktiviteten i Norge uoffisielt startet i 1952 av en gjeng
                på om lag 8 personer som begynte å trene judo ved Sam Melbergs gym. Disse treningene
                ble startet og ledet av Henrik Lundh og Torkel Sauer. Judokompetanse og impulser hentet
                de spesielt fra Danmark, England og Frankrike.
                </p>
                <p>
                Denne gruppen kalte seg etter hvert Norsk Judo og Jiu-jitsu klubb (NJJK), og den ble stiftet
                12.10.1960.
                Senere på høsten i 1962 flytter SMI (Sam Melbergs institutt) til lokaler i Waldemar
                Thranesgate, og NJJK velger derfor å bryte med Melberg, og starter opp på Halling skole.
                Etter en stund flytter Melberg igjen, og i 1966 legger han ned instituttet og flytter til Spania.
                </p>
                <p>
                En parallell til instituttet på Bislet bad er at den alle første karatetreningen i landet også
                startet her, med bla. engelskmennene John Groves og Terrence Westall, ungareren Gabor
                Olgayai, samt nordmannen Alfred Liahagen. Weshall og Groves hadde bla. trent ju jitsu i
                England før de flyttet til Norge. I tillegg til styrketreningen hadde disse lyst til å trene noe
                annet enn judo og ju jitsu. De startet derfor med karate i 1963. Et års tid senere starter disse
                opp landets første karateklubb- Norsk karate klubb, som straks etter endrer navn til Norsk
                Budokan club. Denne navnendringen skal etter sigende være fordi de da også kunne trene
                andre ting enn karate.
                </p>
              </div>
            </div>

            {/* Bildefelt Desktop */}
            <div className="hidden lg:flex lg:col-span-4 flex-col gap-16 mt-32 items-center lg:items-stretch h-full justify-start">
              <HistoryImage 
                aspectClass="aspect-square" 
                src="https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=800" 
                alt="Sam Melberg Arkiv" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- DEL 3: DUREWALL OG LØVSTAD --- */}
      <section className="relative py-24 md:py-40 border-b border-white/5 bg-[#0c0c0c]">
        <HistoryGridGuides />
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            
            {/* Tekstfelt */}
            <div className="lg:col-span-8 lg:pr-24 space-y-12">
              <div className="mb-12">
                <span className="text-jjn-orange font-black tracking-[0.4em] uppercase text-[10px] mb-4 block">Moderne Tid / 現代</span>
                <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
                  DUREWALL <span className="text-outline">& LØVSTAD</span>
                </h2>
              </div>

              <div className="space-y-8 text-gray-400 text-lg md:text-xl font-light leading-relaxed">
                <p>
                Wolfgang Wedde ble også en kjent instruktør i Oslo området, og gjennom sitt institutt drev
                han også noe med ju jitsu tidlig på 1970- tallet. Etter den tid var det
                relativt stille med ju jitsu trening i Norge, og det var først i 1975 ju jitsu skulle få et godt
                fotfeste i Norge. Nils-Erik Løvstad som på den tiden bodde ved Gofjell rett utenfor Kragerø
                begynte å trene hos Kurt Durewall (bilde) i Gøteborg (Gøteborg judo ock jiujitsu-skola).
                Durewall er regnet som pioneren innen moderne svensk ju jitsu. Han er mannen bak
                begrepet «mjuk teknik», og var med på å starte det som i begynnelsen ble ju jitsu seksjonen
                innen Svenska Judoforbundet (Jiu jitsu ble tatt opp som egen seksjon i judoforbundet i
                1965). Durewall kom i kontakt med ju jitsu allerede i 1939, men trente først systematisk ju
                jitsu på 50-tallet. I 1959 ble han gradert 1 dan av Kiyose Nakae i New York. På begynnelsen
                av 70-tallet endres skrivemåten til ju jutsu, og det oppstår en splittelse mellom Durewall og
                budoforbundet. Med Hans Greger ved roret endres systemet med impulser bl.a. Fra
                Raymond Cocatre i Frankrike, og slag og spark tas med i systemet. Dette var helt imot
                Durewalls filosofi.
                </p>

                {/* Mobil-bilde */}
                <HistoryImage 
                  className="lg:hidden my-8"
                  aspectClass="aspect-[1/1.414]" 
                  src="https://images.unsplash.com/photo-1552072092-7f9b8d63efcb?q=80&w=800" 
                  alt="Kurt Durewall" 
                />

                <p>
                Durewall var en foregangsmann innen den litt mer moderne tenkingen rundt ju jitsu. Han
                innførte et unikt tankesett via Svenska Jiu jitsuforbundet hvor grunnprinsippet var, og fortsatt
                er:
                «Med minst mulig kraft skal man nå mest mulig effekt, uten å forårsake smerte eller skade».
                Basert på dette bygde han sin tanke om ju jitsu systemet rundt noen grunnleggende
                prinsipper som dannet grunnlaget for etablering av en rekke klubber i Sverige.
                Dette nevnes da disse prinsippene hadde en sentral tankegang for videre utvikling fra
                mange instruktører i Skandinavia de neste årene. Durewall døde i 2013.
                </p>
                <p>
                Løvstad gikk på skole hos Durewall og allerede som Orange belte startet han opp klubber-
                først Kragerø i 1976, og senere i Drangedal og Stathelle (Telemark), samt Arendal. Klubben i
                Kragerø legges ned når han starter opp de andre klubbene.
                Rune Schou Henrichsen startet sin kampkunst karriere i Stathelle ved årsskifte 1976/1977
                hvor han var bosatt. Hans familie hadde flyttet fra Åsgårdstrand (rett utenfor Tønsberg) til
                Stathelle pga. Hans fars bidrag til å bygge en fabrikk for Diplom-is i Brevik. Han ble sammen
                med Harald Persson instruktør i Stathelle, men også senere i Porsgrunn og Skien hvor det
                ble etablert klubber.
                </p>
                <p>
                Oslo Ju jitsuklubb starter opp rundt årsskiftet 1977/78 i Oslo Turnhall i St. Olavsgate.
                Omtrent på samme tid starter Løvstad sin Løvstad jiu-jitsuskole, som drives på heltid.
                Norges Jiu jitsu forbund stiftes i Oslo turnhall 22.10.1978, i forbindelse med et besøk av Kurt
                Durewall. Forbundet bruker forkortelsen NJF, som medfører en del diskusjoner med Norges
                Judoforbund. Løvstad ansettes samtidig som riksinstruktør i forbundet, og styrer dette
                forbundet i praksis alene. I 1979 startes det opp flere klubber i Norge.
                </p>
                <p>
                Rune S. Henrichsen ansettes av Løvstad på heltid og flytter til Trondheim hvor han starter
                Trondheim Ju jitsuklubb i 1980. På samme tid etablerer han klubber i Molde. Kr. Sund og
                Levanger. I tillegg til dette oppholdt han seg mye i Oslo hvor han utdannet instruktører, og
                deltok på hyppige treningssamlinger.
                Etter hvert kom det flere andre personer inn i styret i NJF, og demokratiske retningslinjer ble
                krevd fra mange instruktører. NJF omorganiseres med nye vedtekter ved Gofjell i 1980.
                Våren 1981 flyttes hovedkontoret til Bergen, hvor Leon Hjelle fra Bergen fungerte som
                president.
                </p>
                <p>
                Sommeren 1981 går Løvstad av som riksinstruktør i NJF, og Runar Omland med bistand fra
                Rune S. Henrichsen overtar som leder for instruktørene. Runar Omland fungerer da som
                instruktør i Sandefjord Ju jitsuklubb. Endelig brudd oppstår mellom Løvstad og NJF høsten
                1981. Dette skyldes ulike oppfatninger om hvordan NJF skulle videreføres. På denne tiden
                ble det også kontakt mellom World Ju jitsu Federation representert ved Richard Morris.
                </p>
              </div>
            </div>

            {/* Bildefelt Desktop */}
            <div className="hidden lg:flex lg:col-span-4 flex-col gap-16 mt-32 items-center lg:items-stretch h-full justify-start">
              <HistoryImage 
                aspectClass="aspect-[1/1.414]" 
                src="https://images.unsplash.com/photo-1552072092-7f9b8d63efcb?q=80&w=800" 
                alt="Kurt Durewall" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- DEL 4: JU JITSU NORGE (JJN) --- */}
      <section className="relative py-24 md:py-40 bg-[#050505]">
        <HistoryGridGuides opacity="opacity-[0.08]" />
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            
            {/* Tekstfelt */}
            <div className="lg:col-span-8 lg:pr-24 space-y-12">
              <div className="mb-12">
                <span className="text-jjn-orange font-black tracking-[0.4em] uppercase text-[10px] mb-4 block">Organisering / 組織</span>
                <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
                  JU JITSU <span className="text-outline">NORGE (JJN)</span>
                </h2>
              </div>

              <div className="space-y-8 text-gray-400 text-lg md:text-xl font-light leading-relaxed">
                <p>
                I 1982 trekker Arendal seg ut av Norges Jiu jitsu forbund, og våren 1983
                følger Romerike jiu-jitsuklubb etter. De aller fleste resterende klubber trekker seg ut av NJF i
                november 1983. Hovedgrunnen til dette er manglende tillitt til styre og dets driftsform.
                I ettertid var det ingen tvil om at Løvstad var en stor organisator, markedsfører og pådriver.
                Han satte ju jitsu klart og tydelig på kartet og var dyktig med tanke på å markedsføre og
                utvikle ju jitsu som et produkt i Norge. Han produserte ulike lærerhefter som ble
                hyppig brukt i undervisningen. Imidlertid kom han på den tiden dessverre på kant med både
                judo- og karatekretser grunnet hans kompromissløse stil. Dette medfører over en periode
                endeløse, og langt på vei useriøse diskusjoner om «budo vold» i mange av landets aviser.
                Denne diskusjonen var en klar parallell til liknende diskusjoner i Sverige. Løvstad driver i dag
                noe som heter Løvstad skolen, hvor han og hans kone har utviklet metoder for
                konflikthåndtering og voldshåndtering rettet mot utsatte yrkesgrupper.
                </p>

                {/* Mobil-bilde 1 */}
                <HistoryImage 
                  className="lg:hidden my-8"
                  aspectClass="aspect-[4/3]" 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800" 
                  alt="Lærehefter" 
                />

                <p>
                I forbindelse med det som praktisk sett medfører en nedleggelse av NJF, legger Runar
                Omland og Rune S. Henrichsen grunnlaget for et nytt undervisningssystem.
                Ju jitsu Norge (JJN) opprettes så i et konstituerende møte den 17.12.1983.
                Rune S. Henrichsen, Runar Omland, og etter hvert Torbjørn Arntsen var forgrunnsfigurene
                for JJN de neste årene. Videre ble Karl Fredrik Skjørshammer en viktig instruktør, og ikke
                minst kjent som en svært dyktig teknisk utøver, hvor han bla. i flere år var leder av vårt
                oppvisningsteam. Det ble etablert en mer demokratisk styringsform, og arbeidet med å få ju
                jitsu anerkjent som en idrett på lik linje med andre arter startet.
                </p>
                <p>
                Den 27 mai 1984 var Norges Karate forbund formelt godkjent som særforbund i NIF.
                Samtidig var det ønskelig med en fusjon med Taekwondo, og senere på året i 1984 endret
                forbundet navn til Norges karate- og taekwondo forbund (NKTF).
                På våren 1991 startet NKTF sitt utredningsarbeid med henblikk på en mulig utvidelse til et
                Norges Budo forbund. Foranledningen var at JJN hadde søkt opptak i NIF ved forrige idretts
                ting 1990 i Haugesund. JJN ble av hensyn til et ønske fra NIF om å begrense antall
                særforbund bedt om å føre samtaler med eksisterende kampsportforbund, slik at JJN kunne
                innlemmes der hvor det var mest naturlig. JJN var på den tiden 20 klubber og ca. 2000
                medlemmer. JJN foretrakk tilknytning til NKTF i stedet for judoforbundet. Den eneste
                forutsetningen fra NKTF`
                s side var at de økonomiske rammene til de eksisterende idrettene
                ikke skulle komme dårligere ut i et Budo forbund. Man dro også til Sverige for å trekke
                lærdom ut fra deres erfaringer med et Budo forbund, som faktisk ble dannet allerede i 1969.
                Den 23 mai 1992 besluttet idrettstinget enstemmig å innlemme ju jitsu som en tredje idrett i
                et Norges Budo forbund.
                </p>

                <div className="space-y-4 pt-8">
                  <p className="text-white">Fremdriften i utredningsarbeidet var som følger:</p>
                  <div className="space-y-3 text-gray-500">
                    <p><span className="text-white">17/10-1990:</span> NIF viser til vedtak på Idrettstinget og ber NKTF ta stilling til JJN`s
                        søknad om opptak i NIF ved eventuell tilknytning til NKTF. Møtet berammet til
                        18/11-1990 ble senere utsatt.</p>
                    <p><span className="text-white">11/3-1991:</span> Første møtet mellom NIF, NKTF og JJN avholdes. NKTF nedsatte en
                        forhandlingsgruppe bestående av Helge Dehlin, Trond Berg og Kjell Paldan. Neste
                        møte mellom partene ble berammet samtidig som det ble foreslått å innhente
                        erfaringsmateriale fra Svenska Budoforbundet. Spesielt Torbjørn Arntsen fra JJN var
                        toneangivende i denne prosessen.</p>
                    <p><span className="text-white">16/4-1991:</span> Møte avholdt mellom representanter for JJN og NKTF.</p>
                    <p><span className="text-white">29/4-1991:</span> NIF ble orientert om samtalene med JJN. Det ble bl.a. gitt uttrykk for at en
                        avgjørende forutsetning for at dette skulle gå i orden var at karate og taekwondo ikke
                        skulle komme dårligere ut enn i dag.</p>
                    <p><span className="text-white">10/05-1991:</span> Forbundsstyret vedtok på møte 10/5-1991 at samtalene med JJN skulle
                        fortsette, og følges opp med et besøk i Sverige.</p>
                    <p><span className="text-white">14/6-1991:</span> Helge Dehlin og Trond Berg avla Svenska Budoforbundet et besøk
                        sammen med Torbjørn Arntsen fra JJN.</p>
                    <p><span className="text-white">19/6-1991:</span> NIF ble orientert om NKTF og JJN`s besøk i Sverige.</p>
                    <p><span className="text-white">9/8-1991:</span> Generalsekretær Kjell Paldan avla Svenska Budoforbundet et besøk.</p>
                    <p><span className="text-white">20/8-1991:</span> Saken ble behandlet i NKTF`s arbeidsutvalg.</p>
                    <p><span className="text-white">3/12-1991:</span> NIF underrettet NKTF om idrettsstyrets vedtak angående utvidet
                        rammetilskudd for 1992, og fremtidige budsjettøkninger ved eventuelt opptak av JJN
                        som egen seksjon.</p>
                    <p><span className="text-white">12/12-1991:</span> NKTF vedtar med basis i NIFs styrevedtak å fremlegge et forslag på
                        forbundstinget i mai 1992, om opptak av Ju Jitsu som egen seksjon i NKTF.</p>
                  </div>
                </div>

                <p>
                Daværende president Helge Dehlin, samt Rune S. Henrichsen og Torbjørn Arntsen hadde
                underveis etablert en svært god kommunikasjon. De hadde mange møter, og de trente
                sammen, og det var liten tvil om at denne gode kommunikasjonen gjorde alt lettere for JJN å
                få innpass i NKTF.
                Den 7 november 1993, arrangerte forbundet Norsk Budo galla i konserthuset i Oslo hvor
                Rune S. Henrichsen var prosjektansvarlig. Her ble blant annet Alain Sailly introdusert for
                Norske kampkunstinteresserte med stor suksess. Showet viste bredden i kampkunstene, og
                med en blanding av show og tradisjon ble dette en «snakkis» i flere år etterpå. Denne
                oppvisningen markerte 20- års jubileet til forbundet (Karateforbundet ble stiftet 20 år
                tidligere).
                Norges Karate og Taekwondo Forbund ble altså opptatt som særforbund i NIF i 1984. I 1992
                ble Ju jitsu tatt opp i forbundet og da ble navnet endret til Norges Budo Forbund. Navnet ble
                blant folk flest misforstått og feiltolket, da disse ikke var kjent med ordet” budo”
                . I 2000 ble
                forbundet «omdøpt» til Norges Kampsportforbund, og tok da inn alle typer kampkunster slik
                det foreligger i dag.
                </p>
                <p>
                I 1992 etablerte John Therien, Richard Morris og Alain Sailly organisasjonen World Kobudo
                Federation, og rundt 1986 etablerte Richard Morris en mindre organisasjon Jiu jitsu
                International.
                Richard Morris fra England ble i mange år en nær samarbeidspartner for
                JJN. Han videreutviklet World Ju jitsu Federation sammen med Robert Clark. Etter mange
                års samarbeid skilte de lag, og gikk hver sin retning innen Ju jitsu. Richard Morris døde i
                2019.
                </p>
                  <p>
                  Dagens situasjon per januar 2026 er at de aller fleste ju jitsu klubber er medlem av Norges
                  Kampsportforbund. Ju jitsu Norge regnes som en stilartsorganisasjon som lever sitt eget liv,
                  men samarbeider med forbundet. Undervisningssystemet er fortsatt under utvikling, og
                  klubbene samarbeider nært. Vi kaller vår stil for JJN Ju jitsu, hvor vi benytter eget varemerke
                  Årets store høydepunkt er den årlige sommerleiren, som også er arena for testing av
                  kandidater til ulike dan grader.
                  Ju jitsu har hatt en noe begrenset utvikling de senere år. </p>
                  
                  {/* Logo-bilde Mobil */}
                  <HistoryImage 
                    className="lg:hidden my-8"
                    aspectClass="aspect-square p-8" 
                    src="/images/historie7.png" 
                    alt="Varemerke Logo" 
                  />

                  <p className="text-white font-black leading-tight">
                  Det må være et håp om at alle
                  klubber som trener ju jitsu kan forenes, og stå sammen for å fortsette utviklingen av en
                  fantastisk selvforsvarsorientert kampkunst.
                  </p>
                
              </div>
            </div>

            {/* Bildefelt Desktop */}
            <div className="hidden lg:flex lg:col-span-4 flex-col gap-16 items-center lg:items-stretch h-full justify-start">
              {/* Lærehefter ved siden av organisering */}
              <HistoryImage 
                className="mt-32"
                aspectClass="aspect-[4/3]" 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800" 
                alt="Lærehefter" 
              />
              
              {/* Logo ved siden av dagens situasjon (Plassert lengre ned) */}
              <div className="mt-auto pb-48">
                <HistoryImage 
                  aspectClass="aspect-square p-8" 
                  src="/images/historie7.png" 
                  alt="Varemerke Logo" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarqueeText />
    </div>
  );
};