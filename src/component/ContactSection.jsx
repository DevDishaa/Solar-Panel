import React from "react";
import { MapPin, PhoneCall, AtSign, Clock } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="w-full bg-transparent    text-white py-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        
        {/* Google Map */}
        <div className="rounded-lg overflow-hidden shadow-lg">
          <iframe
            width="100%"
            height="400"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBAM2o7PiQqwk15LC1XRH2e_KJ-jUa7KYk&zoom=11&maptype=roadmap&q=cambridge+solar+unit+6+Beach+Court%2C+Fenstanton%2C+England%2C+UK"
            title="Google map of Cambridge Solar"
          ></iframe>
        </div>

        {/* Contact Info */}
        <div className="bg-orange-400 p-6 rounded-xl">
          <h2 className="text-3xl font-bold    mb-6">Get In Touch!</h2>

          <div className="space-y-6">
            {/* Address */}
            <div className="flex items-start space-x-4">
              <MapPin className="w-6 h-6 text-orange-400" />
              <div>
                <h3 className="text-lg font-semibold">Address</h3>
                <p className="text-gray-300">
                  Unit 6 Beech Court, Willow Road, Fenstanton, Cambridge, PE28 9RF
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start space-x-4">
              <PhoneCall className="w-6 h-6 text-orange-400" />
              <div>
                <h3 className="text-lg font-semibold">Phone</h3>
                <p className="text-gray-300">
                  <a href="tel:01223863885" className="hover:underline">
                    01223 863885
                  </a>
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start space-x-4">
              <AtSign className="w-6 h-6 text-orange-400" />
              <div>
                <h3 className="text-lg font-semibold">Email</h3>
                <p className="text-gray-300">
                  <a href="mailto:info@cambridge-solar.co.uk" className="hover:underline">
                    info@cambridge-solar.co.uk
                  </a>
                </p>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="flex items-start space-x-4">
              <Clock className="w-6 h-6 text-orange-400" />
              <div>
                <h3 className="text-lg font-semibold">Opening Hours</h3>
                <p className="text-gray-300">
                  Monday to Friday : <br />
                  09:00 AM to 04:30 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
