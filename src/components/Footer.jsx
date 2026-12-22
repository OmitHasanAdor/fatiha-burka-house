import Link from "next/link";
import { FiFacebook, FiInstagram, FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-[#1E2A44] bg-[#0B1A2E]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl tracking-wider text-[#F5F0E6]">
                FATIHA
              </span>
              <span className="mt-0.5 block text-[10px] tracking-[0.3em] text-[#C9B896] uppercase">
                Burka House
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F5F0E6]/50">
              Grace in every fold — premium modest fashion crafted for elegance
              and comfort.
            </p>
            <p className="mt-3 text-xs text-[#F5F0E6]/40">
              Proprietor: Md. Shakil Hossain
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F0E6]/65">
              <li>
                <Link href="/products" className="hover:text-[#C9B896]">
                  All products
                </Link>
              </li>
              <li>
                <Link
                  href="/products?featured=true"
                  className="hover:text-[#C9B896]"
                >
                  Featured
                </Link>
              </li>
              <li>
                <Link href="/products?new=true" className="hover:text-[#C9B896]">
                  New arrivals
                </Link>
              </li>
              <li>
                <Link
                  href="/products?bestseller=true"
                  className="hover:text-[#C9B896]"
                >
                  Best sellers
                </Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
              Help
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F0E6]/65">
              <li>
                <Link href="/contact" className="hover:text-[#C9B896]">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-[#C9B896]">
                  Cart
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-[#C9B896]">
                  Wishlist
                </Link>
              </li>
              <li>
                <span className="text-[#F5F0E6]/45">
                  Delivery: Dhaka ৳80 · Outside ৳150
                </span>
              </li>
            </ul>
          </div>

          {/* Contact — from business card */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F5F0E6]/65">
              <li className="flex items-start gap-2">
                <FaWhatsapp className="mt-0.5 h-4 w-4 shrink-0 text-[#C9B896]" />
                <a
                  href="https://wa.me/8801963643053"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C9B896]"
                >
                  +88 01963-643053
                </a>
              </li>
              <li className="flex items-start gap-2">
                <FiPhone className="mt-0.5 h-4 w-4 shrink-0 text-[#C9B896]" />
                <a href="tel:+8801627260060" className="hover:text-[#C9B896]">
                  +88 01627-260060
                </a>
              </li>
              <li className="flex items-start gap-2">
                <FiMail className="mt-0.5 h-4 w-4 shrink-0 text-[#C9B896]" />
                <a
                  href="mailto:fatiha.burka.house@gmail.com"
                  className="break-all hover:text-[#C9B896]"
                >
                  fatiha.burka.house@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <FiMapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9B896]" />
                <span className="leading-relaxed">
                  Shop No. 12, Hazi Abdur Rahman Super Market,
                  Signboard, National University, Gazipur
                </span>
              </li>
            </ul>
            <div className="mt-4 flex gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1E2A44] text-[#F5F0E6]/60 hover:border-[#C9B896]/40 hover:text-[#C9B896]"
              >
                <FiFacebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1E2A44] text-[#F5F0E6]/60 hover:border-[#C9B896]/40 hover:text-[#C9B896]"
              >
                <FiInstagram className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/8801963643053"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1E2A44] text-[#F5F0E6]/60 hover:border-[#C9B896]/40 hover:text-[#C9B896]"
              >
                <FaWhatsapp className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[#1E2A44] pt-6 text-xs text-[#F5F0E6]/40 sm:flex-row">
          <p>© {year} Fatiha Burka House. All rights reserved.</p>
          <p className="tracking-wide">Grace in every fold</p>
        </div>
      </div>
    </footer>
  );
}