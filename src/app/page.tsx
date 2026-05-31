import Image from "next/image";

const PHONE = "34663434066";
const PHONE_DISPLAY = "+34 663 43 40 66";

const contacts = [
  {
    name: "WhatsApp",
    href: `https://wa.me/${PHONE}`,
    color: "#25D366",
    shadow: "shadow-[0_4px_32px_rgba(37,211,102,0.35)]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 shrink-0">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.541 5.873L.057 23.854a.5.5 0 0 0 .608.608l6.088-1.535A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.694-.504-5.24-1.385l-.374-.217-3.875.977.993-3.76-.24-.389A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
      </svg>
    ),
  },
  {
    name: "Viber",
    href: `viber://chat?number=%2B${PHONE}`,
    color: "#7360F2",
    shadow: "shadow-[0_4px_32px_rgba(115,96,242,0.35)]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 shrink-0">
        <path d="M11.4 0C5.5.2.3 5.5.1 11.4c-.1 3.1.9 6 2.8 8.3L1.6 24l4.5-1.2c2.1 1.3 4.5 2 7 2h.1c5.9-.2 11.1-5.5 11.3-11.4C24.6 7.1 19.2.8 13 .1A14 14 0 0 0 11.4 0zm.7 2c4.8.4 8.7 4.9 8.4 9.8-.2 4.7-4.3 8.7-9 8.9h-.1c-2.1 0-4.1-.6-5.8-1.8l-.4-.3-2.6.7.7-2.5-.3-.4a10 10 0 0 1-1.9-5.9C1.3 6.3 5.6 2.2 10.5 2c.5 0 1.1 0 1.6.1zm1.2 4c-.3-.1-.5 0-.8.1-.3.2-1.2 1.2-1.4 1.6-.2.5-.2.9.1 1.3.1.2.4.6.7 1 .4.4.8.9 1.3 1.3.4.4.9.7 1.3.9.5.2.8.2 1.1 0 .3-.2.9-.9 1.1-1.2.2-.3.3-.6.1-.9-.2-.3-1.2-1-1.5-1.2-.3-.2-.6-.2-.9.1-.2.2-.4.4-.5.6-.1.2-.3.1-.4 0-.6-.4-1-.8-1.4-1.5-.1-.2-.1-.3.1-.5.2-.2.3-.3.5-.5.1-.2.1-.5 0-.7-.1-.1-.4-.7-.5-1z" />
      </svg>
    ),
  },
  {
    name: "Telegram",
    href: `https://t.me/+${PHONE}`,
    color: "#229ED9",
    shadow: "shadow-[0_4px_32px_rgba(34,158,217,0.35)]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 shrink-0">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.19 13.333l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.958.226z" />
      </svg>
    ),
  },
];

const benefits = [
  {
    icon: "💰",
    title: "Salariu atractiv",
    desc: "De la 3.200 € net pe lună + bonusuri de performanță",
  },
  {
    icon: "🚛",
    title: "TIR-uri moderne",
    desc: "Volvo FH, DAF, Scania — parcul auto nou și bine întreținut",
  },
  {
    icon: "📍",
    title: "Rute stabile Europa",
    desc: "Spania, Franța, Germania, Italia și altele",
  },
  {
    icon: "🛡️",
    title: "Suport complet",
    desc: "Asistență permanentă în drum, contracte legale",
  },
];

const requirements = [
  { icon: "🇷🇴", label: "Pașaport românesc valabil" },
  { icon: "📄", label: "Permis categoria CE" },
  { icon: "⭐", label: "Experiența este binevenită" },
  { icon: "✈️", label: "Disponibilitate deplasare Europa" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080d1a] text-white overflow-x-hidden">

      {/* ── HEADER ── */}
      <header className="relative flex justify-center items-center py-5 px-4">
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e2b84a]/30 to-transparent" />
        <Image
          src="/logo.png"
          alt="Jupiter Moment Europa"
          width={130}
          height={130}
          className="rounded-2xl"
          priority
        />
      </header>

      {/* ── HERO ── */}
      <section className="relative">
        <div className="relative h-[500px] md:h-[600px]">
          <Image
            src="/truck.jpeg"
            alt="TIR Volvo Europa"
            fill
            className="object-cover object-center"
            style={{ filter: "brightness(0.35)" }}
            priority
          />
          {/* gradient overlay bottom */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#080d1a]/60 via-transparent to-[#080d1a]" />
          {/* subtle gold glow center */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(226,184,74,0.08)_0%,transparent_70%)]" />

          <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
            <span className="inline-block border border-[#e2b84a]/40 text-[#e2b84a] text-xs font-semibold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-5 backdrop-blur-sm bg-[#e2b84a]/5">
              Recrutare Șoferi TIR
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5 max-w-2xl">
              Lucrează în{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e2b84a] to-[#f5d98a]">
                Europa
              </span>
              <br />
              cu un salariu de top
            </h1>
            <p className="text-gray-300 text-base md:text-lg max-w-md leading-relaxed mb-8">
              Oportunitate reală pentru șoferi profesioniști din Moldova.
              Contracte legale, TIR-uri moderne, plată la timp.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#e2b84a] to-[#c9a030] text-[#080d1a] font-bold text-base px-8 py-4 rounded-2xl hover:scale-105 transition-transform duration-200 shadow-[0_4px_32px_rgba(226,184,74,0.4)]"
            >
              Aplică acum
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* ── SALARY STRIP ── */}
      <section className="relative py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden border border-[#e2b84a]/30 bg-gradient-to-r from-[#e2b84a]/10 via-[#e2b84a]/5 to-[#e2b84a]/10 backdrop-blur-sm px-8 py-7 text-center">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(226,184,74,0.12)_0%,transparent_70%)]" />
            <p className="relative text-[#e2b84a]/70 text-xs font-semibold tracking-widest uppercase mb-1">Salariu lunar</p>
            <p className="relative text-4xl md:text-5xl font-extrabold text-white">
              3.200 <span className="text-[#e2b84a]">€</span>
              <span className="text-2xl md:text-3xl font-semibold text-gray-300 ml-2">+ bonus</span>
            </p>
            <p className="relative text-gray-400 text-sm mt-2">Plată în avans · Contracte legale UE</p>
          </div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className="max-w-2xl mx-auto px-4 py-10">
        <h2 className="text-center text-xs font-semibold tracking-[0.2em] uppercase text-[#e2b84a]/60 mb-2">
          De ce noi
        </h2>
        <p className="text-center text-2xl font-bold text-white mb-8">Ce îți oferim</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="group relative rounded-2xl border border-white/8 bg-white/3 hover:border-[#e2b84a]/30 hover:bg-[#e2b84a]/5 transition-all duration-300 p-5"
            >
              <div className="text-3xl mb-3">{b.icon}</div>
              <h3 className="font-bold text-white mb-1">{b.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TRUCK IMAGE ── */}
      <section className="max-w-2xl mx-auto px-4 pb-10">
        <div className="relative h-52 md:h-64 rounded-3xl overflow-hidden border border-white/8">
          <Image
            src="/truck.jpeg"
            alt="TIR Volvo pe autostrada"
            fill
            className="object-cover object-center"
            style={{ filter: "brightness(0.65) saturate(1.1)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a]/60 to-transparent" />
          <div className="absolute bottom-4 left-5 right-5">
            <p className="text-white font-semibold text-sm">Volvo FH Globetrotter · Rute internaționale Europa</p>
          </div>
        </div>
      </section>

      {/* ── REQUIREMENTS ── */}
      <section className="max-w-2xl mx-auto px-4 pb-12">
        <h2 className="text-center text-xs font-semibold tracking-[0.2em] uppercase text-[#e2b84a]/60 mb-2">
          Condiții
        </h2>
        <p className="text-center text-2xl font-bold text-white mb-8">Ce ai nevoie</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {requirements.map((r) => (
            <div
              key={r.label}
              className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/3 px-5 py-4"
            >
              <span className="text-2xl">{r.icon}</span>
              <span className="text-gray-200 font-medium text-sm">{r.label}</span>
              <svg className="ml-auto w-4 h-4 text-[#e2b84a] shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          ))}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section className="max-w-lg mx-auto px-4 pb-20" id="contact">
        <h2 className="text-center text-xs font-semibold tracking-[0.2em] uppercase text-[#e2b84a]/60 mb-2">
          Contact
        </h2>
        <p className="text-center text-2xl font-bold text-white mb-2">Scrie-ne acum</p>
        <p className="text-center text-gray-400 text-sm mb-8">
          Răspundem rapid · {PHONE_DISPLAY}
        </p>
        <div className="flex flex-col gap-4">
          {contacts.map((c) => (
            <a
              key={c.name}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-4 rounded-2xl px-6 py-5 text-white font-bold text-base transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${c.shadow}`}
              style={{ backgroundColor: c.color }}
            >
              {c.icon}
              <div className="flex-1">
                <span className="block text-base font-bold">{c.name}</span>
                <span className="block text-sm opacity-80 font-normal">{PHONE_DISPLAY}</span>
              </div>
              <svg className="w-5 h-5 opacity-70" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          ))}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="relative text-center py-8 px-4">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <Image src="/logo.png" alt="Jupiter Moment Europa" width={56} height={56} className="rounded-xl mx-auto mb-3 opacity-60" />
        <p className="text-gray-600 text-xs">
          © {new Date().getFullYear()} Jupiter Moment Europa · Toate drepturile rezervate
        </p>
      </footer>
    </main>
  );
}
