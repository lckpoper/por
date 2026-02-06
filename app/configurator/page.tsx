"use client";

import { useMemo, useState } from "react";
import { SectionHeading } from "../../components/SectionHeading";
import { modelLineup } from "../../data/models";

const colors = [
  { name: "Crayon White", hex: "#f1f1f1" },
  { name: "Jet Black", hex: "#0c0c0f" },
  { name: "Guards Red", hex: "#d5001c" },
  { name: "Neptune Blue", hex: "#1e3a8a" }
];

const wheels = [
  { name: "21-inch Aero Disc", price: 4200 },
  { name: "22-inch RS Spyder", price: 6200 },
  { name: "23-inch Performance Carbon", price: 9800 }
];

const packages = [
  { name: "Sport Chrono", price: 5400 },
  { name: "Track Telemetry", price: 3100 },
  { name: "Carbon Design", price: 7600 }
];

export default function ConfiguratorPage() {
  const [activeModel, setActiveModel] = useState(modelLineup[0]);
  const [activeColor, setActiveColor] = useState(colors[2]);
  const [activeWheel, setActiveWheel] = useState(wheels[1]);
  const [activePackage, setActivePackage] = useState(packages[0]);

  const total = useMemo(
    () => activeWheel.price + activePackage.price + Number(activeModel.basePrice.replace(/\D/g, "")),
    [activeModel, activeWheel, activePackage]
  );

  return (
    <main>
      <section className="section-padding pt-40">
        <div className="container-screen grid gap-12 lg:grid-cols-[1.1fr,0.9fr]">
          <SectionHeading
            eyebrow="Configurator"
            title="Build your Porsche with cinematic precision"
            description="A live configuration lab with adaptive pricing, performance packages, and material intelligence." 
          />
          <div className="glass-panel rounded-[32px] p-8">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Vehicle selection</p>
            <div className="mt-6 grid gap-3">
              {modelLineup.map((model) => (
                <button
                  key={model.slug}
                  type="button"
                  onClick={() => setActiveModel(model)}
                  className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${
                    activeModel.slug === model.slug
                      ? "border-white/40 bg-white/10 text-white light:border-black/40 light:bg-black/10 light:text-black"
                      : "border-white/10 text-white/70 light:border-black/10 light:text-black/70"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg">{model.name}</span>
                    <span className="text-xs uppercase tracking-[0.3em]">{model.basePrice}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-screen grid gap-8 lg:grid-cols-[1fr,1fr]">
          <div className="glass-panel rounded-[32px] p-8">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Exterior color</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {colors.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => setActiveColor(color)}
                  className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition ${
                    activeColor.name === color.name
                      ? "border-white/40 bg-white/10 text-white light:border-black/40 light:bg-black/10 light:text-black"
                      : "border-white/10 text-white/70 light:border-black/10 light:text-black/70"
                  }`}
                >
                  <span className="h-6 w-6 rounded-full" style={{ backgroundColor: color.hex }} />
                  <span>{color.name}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="glass-panel rounded-[32px] p-8">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Wheel sets</p>
            <div className="mt-6 grid gap-3">
              {wheels.map((wheel) => (
                <button
                  key={wheel.name}
                  type="button"
                  onClick={() => setActiveWheel(wheel)}
                  className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${
                    activeWheel.name === wheel.name
                      ? "border-white/40 bg-white/10 text-white light:border-black/40 light:bg-black/10 light:text-black"
                      : "border-white/10 text-white/70 light:border-black/10 light:text-black/70"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg">{wheel.name}</span>
                    <span className="text-xs uppercase tracking-[0.3em]">+${wheel.price}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-screen grid gap-8 lg:grid-cols-[1fr,1fr]">
          <div className="glass-panel rounded-[32px] p-8">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Performance packages</p>
            <div className="mt-6 grid gap-3">
              {packages.map((pkg) => (
                <button
                  key={pkg.name}
                  type="button"
                  onClick={() => setActivePackage(pkg)}
                  className={`rounded-2xl border px-4 py-3 text-left text-sm transition ${
                    activePackage.name === pkg.name
                      ? "border-white/40 bg-white/10 text-white light:border-black/40 light:bg-black/10 light:text-black"
                      : "border-white/10 text-white/70 light:border-black/10 light:text-black/70"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg">{pkg.name}</span>
                    <span className="text-xs uppercase tracking-[0.3em]">+${pkg.price}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
          <div className="glass-panel rounded-[32px] p-8">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60 light:text-black/60">Build summary</p>
            <div className="mt-6 space-y-4 text-sm text-white/70 light:text-black/70">
              <div className="flex items-center justify-between">
                <span>Model</span>
                <span>{activeModel.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Color</span>
                <span>{activeColor.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Wheels</span>
                <span>{activeWheel.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Package</span>
                <span>{activePackage.name}</span>
              </div>
              <div className="h-px w-full bg-white/10 light:bg-black/10" />
              <div className="flex items-center justify-between text-lg font-display text-white light:text-porsche-night">
                <span>Total</span>
                <span>${total.toLocaleString()}</span>
              </div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/50 light:text-black/50">Estimated MSRP</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
