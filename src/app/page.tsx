import Image from "next/image";

const PHONE = "34663434066";
const PHONE_DISPLAY = "+34 663 43 40 66";

const contacts = [
  {
    name: "WhatsApp",
    href: `https://wa.me/${PHONE}`,
    bg: "bg-[#25D366]",
    hover: "hover:bg-[#1ebe5a]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.561 4.14 1.541 5.873L.057 23.854a.5.5 0 0 0 .608.608l6.088-1.535A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.907 0-3.694-.504-5.24-1.385l-.374-.217-3.875.977.993-3.76-.24-.389A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
      </svg>
    ),
  },
  {
    name: "Viber",
    href: `viber://chat?number=%2B${PHONE}`,
    bg: "bg-[#7360F2]",
    hover: "hover:bg-[#5b4bd4]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M11.4 0C5.5.2.3 5.5.1 11.4c-.1 3.1.9 6 2.8 8.3L1.6 24l4.5-1.2c2.1 1.3 4.5 2 7 2h.1c5.9-.2 11.1-5.5 11.3-11.4C24.6 7.1 19.2.8 13 .1A14 14 0 0 0 11.4 0zm.7 2c4.8.4 8.7 4.9 8.4 9.8-.2 4.7-4.3 8.7-9 8.9h-.1c-2.1 0-4.1-.6-5.8-1.8l-.4-.3-2.6.7.7-2.5-.3-.4a10 10 0 0 1-1.9-5.9C1.3 6.3 5.6 2.2 10.5 2c.5 0 1.1 0 1.6.1zm1.2 4c-.3-.1-.5 0-.8.1-.3.2-1.2 1.2-1.4 1.6-.2.5-.2.9.1 1.3.1.2.4.6.7 1 .4.4.8.9 1.3 1.3.4.4.9.7 1.3.9.5.2.8.2 1.1 0 .3-.2.9-.9 1.1-1.2.2-.3.3-.6.1-.9-.2-.3-1.2-1-1.5-1.2-.3-.2-.6-.2-.9.1-.2.2-.4.4-.5.6-.1.2-.3.1-.4 0-.6-.4-1-.8-1.4-1.5-.1-.2-.1-.3.1-.5.2-.2.3-.3.5-.5.1-.2.1-.5 0-.7-.1-.1-.4-.7-.5-1z" />
      </svg>
    ),
  },
  {
    name: "Telegram",
    href: `https://t.me/+${PHONE}`,
    bg: "bg-[#229ED9]",
    hover: "hover:bg-[#1a8bc0]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.19 13.333l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.958.226z" />
      </svg>
    ),
  },
];

const requirements = [
  { icon: "📋", text: "Pașaport românesc valabil" },
  { icon: "🚛", text: "Permis categoria CE (obligatoriu)" },
  { icon: "✅", text: "Experiența este binevenită" },
  { icon: "🌍", text: "Disponibilitate pentru rute Europa" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0f1e] text-white">
      {/* Header */}
      <header className="flex justify-center items-center py-6 px-4 border-b border-white/10">
        <Image
          src="/logo.png"
          alt="Jupiter Moment Europa"
          width={160}
          height={160}
          className="rounded-xl"
          priority
        />
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative h-[420px] md:h-[520px]">
          <Image
            src="/truck.jpeg"
            alt="TIR pe ruta europeana"
            fill
            className="object-cover object-center brightness-50"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1e]/40 via-transparent to-[#0a0f1e]" />
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
            <p className="text-[#e2b84a] text-sm font-semibold tracking-widest uppercase mb-3">
              Jupiter Moment Europa
            </p>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4 max-w-2xl">
              Șoferi TIR pentru<br />
              <span className="text-[#e2b84a]">Europa</span>
            </h1>
            <p className="text-gray-300 text-base md:text-lg max-w-md">
              Oportunitate de carieră pentru șoferi profesioniști din Moldova
            </p>
          </div>
        </div>
      </section>

      {/* Salary Banner */}
      <section className="bg-[#e2b84a] text-[#0a0f1e] py-5 px-4 text-center">
        <p className="text-xl md:text-2xl font-extrabold tracking-tight">
          Salariu de la{" "}
          <span className="text-3xl md:text-4xl">3.200 €</span>{" "}
          <span className="font-medium">+ bonus lunar</span>
        </p>
      </section>

      {/* Requirements */}
      <section className="max-w-2xl mx-auto px-4 py-12">
        <h2 className="text-center text-xl font-bold text-[#e2b84a] uppercase tracking-widest mb-8">
          Condiții
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {requirements.map((r) => (
            <div
              key={r.text}
              className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl px-5 py-4"
            >
              <span className="text-2xl">{r.icon}</span>
              <span className="text-base text-gray-200 font-medium">{r.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Truck image divider */}
      <section className="max-w-2xl mx-auto px-4 pb-12">
        <div className="relative h-48 rounded-2xl overflow-hidden border border-white/10">
          <Image
            src="/truck.jpeg"
            alt="TIR Volvo Europa"
            fill
            className="object-cover object-center brightness-75"
          />
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-lg mx-auto px-4 pb-16" id="contact">
        <h2 className="text-center text-xl font-bold text-[#e2b84a] uppercase tracking-widest mb-2">
          Contactează-ne
        </h2>
        <p className="text-center text-gray-400 mb-8 text-sm">
          {PHONE_DISPLAY}
        </p>
        <div className="flex flex-col gap-4">
          {contacts.map((c) => (
            <a
              key={c.name}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-3 ${c.bg} ${c.hover} text-white font-bold text-lg rounded-2xl py-4 transition-all duration-200 shadow-lg active:scale-95`}
            >
              {c.icon}
              {c.name} — {PHONE_DISPLAY}
            </a>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-600 text-xs py-6 border-t border-white/5">
        © {new Date().getFullYear()} Jupiter Moment Europa. Toate drepturile rezervate.
      </footer>
    </main>
  );
}
