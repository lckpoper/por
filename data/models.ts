export const modelLineup = [
  {
    slug: "911-turbo-s",
    name: "911 Turbo S",
    category: "Iconic performance",
    description:
      "Rear-engine precision with active aero, intelligent torque distribution, and a cockpit tuned for relentless acceleration.",
    highlight: "0-100 km/h in 2.7s · 650 PS · PDCC Sport",
    heroLabel: "Rear-engine supremacy",
    basePrice: "$212,000",
    metrics: [
      { label: "Power", value: "650 PS" },
      { label: "0-100 km/h", value: "2.7s" },
      { label: "Top speed", value: "330 km/h" },
      { label: "Downforce", value: "+25%" }
    ],
    specs: [
      {
        title: "Aero intelligence",
        detail: "Adaptive front and rear aero surfaces shift in 50ms to balance drag and grip."
      },
      {
        title: "Ceramic braking",
        detail: "PCCB with thermal management keeps braking force consistent lap after lap."
      },
      {
        title: "Torque vectoring",
        detail: "PTV Plus reads steering input to send power precisely across the rear axle."
      }
    ]
  },
  {
    slug: "taycan-turbo-gt",
    name: "Taycan Turbo GT",
    category: "Electric performance",
    description:
      "Electric torque architecture with rapid-response cooling, two-speed rear transmission, and cinematic acceleration.",
    highlight: "0-100 km/h in 2.3s · 1,034 PS overboost · 800V",
    heroLabel: "Electric dominance",
    basePrice: "$198,000",
    metrics: [
      { label: "Power", value: "1,034 PS" },
      { label: "0-100 km/h", value: "2.3s" },
      { label: "Charging", value: "18 min" },
      { label: "Range", value: "555 km" }
    ],
    specs: [
      {
        title: "Pulse inverter",
        detail: "Silicon carbide inverters deliver higher energy density and instant torque pulses."
      },
      {
        title: "Thermal circuit",
        detail: "Multi-circuit cooling stabilizes battery temperature under sustained performance."
      },
      {
        title: "Track-ready chassis",
        detail: "Active ride height and torque vectoring deliver motorsport-grade precision."
      }
    ]
  },
  {
    slug: "cayenne-turbo-e-hybrid",
    name: "Cayenne Turbo E-Hybrid",
    category: "Performance luxury SUV",
    description:
      "Adaptive SUV performance with hybrid torque boost, active roll stabilization, and panoramic cabin control.",
    highlight: "0-100 km/h in 3.7s · 739 PS · E-Hybrid",
    heroLabel: "SUV performance architecture",
    basePrice: "$165,000",
    metrics: [
      { label: "Power", value: "739 PS" },
      { label: "0-100 km/h", value: "3.7s" },
      { label: "Electric range", value: "82 km" },
      { label: "Payload", value: "770 kg" }
    ],
    specs: [
      {
        title: "Hybrid torque",
        detail: "Electro boost merges with V8 response for immediate launch intensity."
      },
      {
        title: "Active roll control",
        detail: "48V stabilizers maintain composure through high-speed cornering."
      },
      {
        title: "Cabin command",
        detail: "Curated driver displays adapt to off-road, sport, and touring profiles."
      }
    ]
  }
];

export const modelThemes = {
  "911-turbo-s": {
    accent: "from-red-500/20 via-porsche-red/40 to-transparent",
    tone: "Stuttgart precision"
  },
  "taycan-turbo-gt": {
    accent: "from-cyan-400/20 via-blue-500/30 to-transparent",
    tone: "Electric velocity"
  },
  "cayenne-turbo-e-hybrid": {
    accent: "from-emerald-400/20 via-lime-500/30 to-transparent",
    tone: "Hybrid command"
  }
};
