/* --- 1) Mer avstand TOPP / BUNN (padding & margin) --- */
// Padding (innvendig)
<div className="pt-16 pb-24">...</div>     // padding-top / padding-bottom
<div className="py-24">...</div>           // samme top+bottom
<div className="px-6 md:px-12 lg:px-24">   // venstre+høyre, responsivt

// Margin (utvendig)
<div className="mt-12 mb-6">...</div>
<div className="my-10">...</div>           // samme top+bottom
<div className="mx-auto">...</div>         // senter horisontalt (ofte med max-w)

/* --- 2) “Force” spacing (når noe overstyrer deg) --- */
// ! foran class tvinger den (important)
<div className="!pt-0 !mt-0">...</div>

// eller arbitrary values
<div className="pt-[220px] pb-[96px]">...</div>
<div className="mt-[3.25rem]">...</div>

/* --- 3) RESPONSIV spacing (mobil først) --- */
// Mobil: pt-24, fra md: pt-40, fra lg: pt-56
<section className="pt-24 md:pt-40 lg:pt-56">...</section>

/* --- 4) SPACE mellom barn (uten å gi margin på hver) --- */
// Vertikal “stack”
<div className="space-y-6">
  <p>...</p>
  <p>...</p>
</div>

// Horisontal “row”
<div className="flex gap-3 md:gap-6">...</div>

// Grid gap
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">...</div>

/* --- 5) Min-h / full height / “hero” høyde --- */
<section className="h-screen min-h-[600px]">...</section>
<div className="min-h-screen">...</div>

/* --- 6) MAX WIDTH + sentrering (sånn du gjør) --- */
<div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-24">...</div>

/* --- 7) Tekstlinjehøyde & bokstavavstand (ser du bruker) --- */
<h1 className="leading-[0.85] tracking-tighter">...</h1>
<span className="tracking-[0.6em] uppercase text-[10px]">...</span>

/* --- 8) Når “pt-64” føles for mye/lite på mobil --- */
// Typisk: mindre padding på mobil, mer på desktop
<div className="pt-32 md:pt-48 lg:pt-64">...</div>

/* --- 9) Seksjons-standard du kan gjenbruke --- */
// “normal seksjon”
<section className="relative py-24 md:py-40 border-t border-white/5">...</section>

// “mye luft”
<section className="relative py-32 md:py-56">...</section>

/* --- 10) Stacking med overlay (z-index) --- */
// Bakgrunn
<div className="absolute inset-0 z-0">...</div>
// Innhold over
<div className="relative z-10">...</div>
// Enda høyere (CTA/knapper)
<div className="relative z-20">...</div>

/* --- 11) Full-bleed innhold til kanten på mobil --- */
// Mobil: px-0. Fra md: legg inn padding.
<div className="px-0 md:px-12 lg:px-24">...</div>

/* --- 12) “Safe area” (iPhone notch) --- */
// Gir litt luft på topp/bunn for safe area
<div className="pt-[calc(4rem+env(safe-area-inset-top))]">
  ...
</div>

/* --- 13) “Sticky header offset” (hvis du har navbar) --- */
// Hvis navbar er f.eks 80px høy:
<section className="scroll-mt-20">...</section>  // 20*4px = 80px
// eller
<section className="scroll-mt-[80px]">...</section>

/* ============================
   EKSTRA: raske “feil-fiks”
   ============================ */

/* A) “Hvorfor virker ikke mt/pt?” */
//
// 1) Collapsing margins: bruk padding på parent i stedet for margin på child.
// 2) Element er absolute/fixed: margin flytter ikke som du tror.
// 3) Overstyring: legg !mt-..., !pt-... eller flytt class sist.
// 4) Flex/grid: bruk gap/space-y i stedet for margin på barna.

/* B) “Jeg vil ha lik avstand mellom seksjoner overalt” */
//
// Lag en standard: py-24 md:py-40, og bruk den på alle <section>.
// Så juster bare de få som trenger mer/mindre.