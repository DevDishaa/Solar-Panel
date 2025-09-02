import { Phone, AtSign, MapPin, Facebook, Twitter } from "lucide-react";
import ContactSection from "./ContactSection";

export default function Footer() {
  return (
    <div className="box bg-contain" style={{background:"url('https://cambridge-solar.co.uk/wp-content/uploads/2025/03/cambrudge-solar-footer-bg.webp')"}}>
    <footer className="bg-transparent text-gray-800">
        <ContactSection/>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-6 py-12 text-gray-500">
        
        {/* Logo + Text */}
        <div>
          <a href="/">
            <img
              src="https://cambridge-solar.co.uk/wp-content/uploads/2025/03/cambridge-solar-logo.webp"
              alt="Cambridge Solar"
              className="h-12 mb-4"
            />
          </a>
          <p className="text-sm ">
            Empowering homes and businesses with sustainable solar solutions. Reliable installation and maintenance tailored to your energy needs.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold mb-3">Contact Us</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4" /> 
              <a href="tel:01223863885">01223 863885</a>
            </li>
            <li className="flex items-center gap-2">
              <AtSign className="w-4 h-4" /> 
              <a href="mailto:info@cambridge-solar.co.uk">info@cambridge-solar.co.uk</a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4" /> 
              Unit 6 Beech Court, Willow Road, Fenstanton, Cambridge, PE28 9RF
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/why-us/">Why Us?</a></li>
            <li><a href="/solar-pv/">Solar</a></li>
            <li><a href="/battery-storage/">Battery Storage</a></li>
            <li><a href="/ev-chargers/">EV Chargers</a></li>
            <li><a href="/electrical/">Electrical</a></li>
          </ul>
        </div>

        {/* Payments + Social */}
        <div>
          <h3 className="font-semibold mb-3">We Accept</h3>
          <img
            src="https://cambridge-solar.co.uk/wp-content/uploads/2025/03/payment-img.webp"
            alt="Payments"
            className="mb-4"
          />
          <a
            href="https://buy.stripe.com/00w8wIcSV7qpgX2ayB6oo00"
            className="inline-block bg-orange-500 text-white px-4 py-2 rounded-lg text-sm"
          >
            MAKE A PAYMENT
          </a>

          <div className="flex gap-4 mt-4">
            <a href="https://twitter.com/CambridgeSolar" target="_blank" rel="noopener noreferrer">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="https://www.facebook.com/CambridgeSolar" target="_blank" rel="noopener noreferrer">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t py-4 text-center text-sm text-gray-600 px-6">
        <p>
          © 2025 Cambridge Solar All rights reserved. | Powered By{" "}
          <a href="https://webuildtrades.com/" target="_blank" rel="noreferrer" className="underline">
            We Build Trades
          </a>{" "}
          2025
        </p>
        <p className="mt-2">
          <a href="/privacy-policy/">Privacy Policy</a> |{" "}
          <a href="/terms-conditions/">Terms of Use</a> |{" "}
          <a href="/sitemap/">Sitemap</a>
        </p>
      </div>
    </footer>
    </div>
  );
}
