"use client";

import { useState } from "react";
import { Calendar, MapPin, Users, Globe, Mic, ArrowRight } from "lucide-react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const images = [
  "/images/mombasa-forum/keynote.jpg",
  "/images/mombasa-forum/speaker.jpg",
  "/images/mombasa-forum/workshop.jpg",
  "/images/mombasa-forum/session.jpg",
  "/images/mombasa-forum/network.jpg",
  "/images/mombasa-forum/delegates.jpg",
  "/images/mombasa-forum/research.jpg",
  "/images/mombasa-forum/why-attend.jpg",
  "/images/mombasa-forum/signing.jpg",
  "/images/mombasa-forum/mission.jpg",
];

export default function ACFMombasaEventPage() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  return (
    <main className="bg-white text-gray-900">
      <section
        className="relative h-[70vh] flex items-center"
        style={{
          backgroundImage: "url('/images/mombasa-forum/workshop.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative max-w-7xl mx-auto px-6 text-white">
          <span className="text-sm font-semibold tracking-wide uppercase text-[#FFB4A6]">
            Event archive
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold mt-3">
            Africa Childcare Forum Mombasa 2026
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-gray-200">
            Uniting for Care: Africa’s Call to the World — the second Africa
            Childcare Forum, hosted in Mombasa, Kenya.
          </p>
          <div className="mt-8 flex flex-wrap gap-6 text-sm text-gray-200">
            <div className="flex items-center gap-2">
              <Calendar />
              13–15 October 2026
            </div>
            <div className="flex items-center gap-2">
              <MapPin />
              PrideInn Flamingo Beach Resort &amp; Spa, Mombasa
            </div>
            <div className="flex items-center gap-2">
              <Users />
              450+ Participants
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-14 text-gray-900">
            Forum Gallery
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {images.map((src, i) => (
              <div
                key={src}
                className="overflow-hidden rounded-xl cursor-pointer group"
                onClick={() => {
                  setIndex(i);
                  setOpen(true);
                }}
              >
                <img
                  src={src}
                  className="w-full h-72 object-cover transition duration-500 group-hover:scale-110"
                  alt="ACF Mombasa 2026"
                />
              </div>
            ))}
          </div>
        </div>
        <Lightbox
          open={open}
          close={() => setOpen(false)}
          index={index}
          slides={images.map((src) => ({ src }))}
        />
      </section>

      <section className="bg-[#FFF4F0] py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            Forum at a Glance
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl text-center shadow">
              <Users className="mx-auto text-[#E5553C] mb-4" size={36} />
              <p className="text-4xl font-bold">450+</p>
              <p className="text-gray-600">Participants</p>
            </div>
            <div className="bg-white p-8 rounded-xl text-center shadow">
              <Globe className="mx-auto text-[#E5553C] mb-4" size={36} />
              <p className="text-4xl font-bold">30+</p>
              <p className="text-gray-600">Countries Represented</p>
            </div>
            <div className="bg-white p-8 rounded-xl text-center shadow">
              <Mic className="mx-auto text-[#E5553C] mb-4" size={36} />
              <p className="text-4xl font-bold">70+</p>
              <p className="text-gray-600">Speakers</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">
            Photos and videos
          </h2>
          <p className="text-gray-600 mb-8">
            Browse the full ACF Mombasa 2026 photo gallery, or continue to
            ACF Uganda 2027.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/acf-mombasa-2026/gallery"
              className="inline-flex items-center gap-2 bg-[#E5553C] text-white px-8 py-4 rounded-lg hover:bg-[#cf4b35]"
            >
              Open full gallery
              <ArrowRight size={18} />
            </a>
            <a
              href="/event-register"
              className="inline-flex items-center gap-2 border-2 border-[#E5553C] text-[#E5553C] px-8 py-4 rounded-lg hover:bg-[#FFF4F0]"
            >
              Register for Uganda 2027
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
