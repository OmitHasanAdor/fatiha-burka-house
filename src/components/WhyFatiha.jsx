import { FiShield, FiTruck, FiHeart, FiAward } from "react-icons/fi";

const points = [
  {
    icon: FiAward,
    title: "Quality fabrics",
    text: "Premium nida and carefully selected materials made for all-day comfort and a refined look.",
  },
  {
    icon: FiHeart,
    title: "Modest elegance",
    text: "Designs that honour coverage without compromising on style — soft layers, clean finishes.",
  },
  {
    icon: FiTruck,
    title: "Easy delivery",
    text: "Cash on delivery nationwide. Inside Dhaka ৳80 · Outside Dhaka ৳150.",
  },
  {
    icon: FiShield,
    title: "Trusted local shop",
    text: "Real store in Gazipur — talk to us on WhatsApp or visit Shop No. 12, Signboard.",
  },
];

export default function WhyFatiha() {
  return (
    <section className="bg-[#0A1628] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
            Why us
          </p>
          <h2 className="mt-3 font-serif text-2xl font-medium text-[#F5F0E6] sm:text-4xl">
            Why Fatiha Burka House?
          </h2>
          <p className="mt-3 text-sm text-[#F5F0E6]/55">
            A few reasons customers choose us again and again.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {points.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5 transition hover:border-[#C9B896]/30"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C9B896]/10 text-[#C9B896]">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-medium text-[#F5F0E6]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#F5F0E6]/55">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}