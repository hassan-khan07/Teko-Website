// Original text from teko.com.pk (Industrial & Manufacturing product page: High-Grade Steel & Alloys).
export type Grade = { grade: string; std: string; props: string; apps: string };
export const materialFamilies: { id: string; title: string; grades: Grade[] }[] = [
 {
  "id": "alloy-steel",
  "title": "Alloy Steel",
  "grades": [
   {
    "grade": "AISI 4140 (Cr-Mo)",
    "std": "ASTM A29",
    "props": "High strength, toughness, fatigue & wear resistance",
    "apps": "Shafts, spindles, crankshafts, heavy-duty parts"
   },
   {
    "grade": "4340 (Ni-Cr-Mo)",
    "std": "DIN 1.6582 / JIS SNCM8",
    "props": "Extremely high strength, toughness, and hardenability",
    "apps": "Aircraft landing gear, heavy-duty shafts, gears"
   },
   {
    "grade": "AISI 8620 (Ni-Cr-Mo)",
    "std": "ASTM A29",
    "props": "Case-hardening steel with good core toughness",
    "apps": "Gears, camshafts, bearings, automotive components"
   },
   {
    "grade": "AISI 9310 (Ni-Cr-Mo)",
    "std": "ASTM A29",
    "props": "High hardenability, excellent fatigue resistance",
    "apps": "Aerospace gears, helicopter transmissions, high-stress components"
   }
  ]
 },
 {
  "id": "high-strength-low-alloy-hsla-steel",
  "title": "High-Strength Low-Alloy (HSLA) Steel",
  "grades": [
   {
    "grade": "ASTM A572 Grade 50",
    "std": "ASTM A572",
    "props": "Higher strength-to-weight vs mild steel, good weldability",
    "apps": "Buildings, heavy equipment, wind towers, bridges"
   },
   {
    "grade": "ASTM A709 Grade 50",
    "std": "ASTM A709",
    "props": "Weathering steel with enhanced corrosion resistance",
    "apps": "Bridges, structural steelwork, offshore platforms"
   },
   {
    "grade": "S355 (EN 10025)",
    "std": "EN 10025",
    "props": "High yield strength, good weldability",
    "apps": "Construction, cranes, bridges, structural members"
   }
  ]
 },
 {
  "id": "stainless-steel",
  "title": "Stainless Steel",
  "grades": [
   {
    "grade": "304 (18/8)",
    "std": "Austenitic",
    "props": "Excellent corrosion resistance, ductile, cryogenic toughness",
    "apps": "Tanks, pressure vessels, railings, furnace sheets"
   },
   {
    "grade": "316/316L",
    "std": "Austenitic",
    "props": "Superior corrosion resistance (added Mo), excellent weldability",
    "apps": "Chemical processing, marine environments, food processing"
   },
   {
    "grade": "321",
    "std": "Austenitic (Ti-stabilized)",
    "props": "Resistance to intergranular corrosion, high-temperature stability",
    "apps": "Aerospace exhaust systems, heat exchangers, expansion joints"
   },
   {
    "grade": "347",
    "std": "Austenitic (Nb-stabilized)",
    "props": "Excellent high-temperature strength, prevents sensitization",
    "apps": "High-temperature service, aircraft applications, chemical processing"
   }
  ]
 },
 {
  "id": "nickel-based-superalloys",
  "title": "Nickel-Based Superalloys",
  "grades": [
   {
    "grade": "Inconel 625",
    "std": "Ni-Cr-Mo",
    "props": "Excellent corrosion resistance, high strength, good weldability",
    "apps": "Aircraft ducting, heat exchangers, seawater components"
   },
   {
    "grade": "Inconel 718",
    "std": "Ni-Cr-Fe",
    "props": "High strength up to 700°C, excellent creep resistance",
    "apps": "Jet engines, gas turbines, rocket motors, reactors"
   },
   {
    "grade": "Incoloy 825",
    "std": "Ni-Fe-Cr",
    "props": "Excellent resistance to reducing and oxidizing acids",
    "apps": "Chemical processing, oil & gas, fuel reprocessing"
   },
   {
    "grade": "Hastelloy C-276",
    "std": "Ni-Mo-Cr",
    "props": "Outstanding corrosion resistance in severe environments",
    "apps": "Chemical processing, pollution control, pulp & paper"
   }
  ]
 },
 {
  "id": "titanium-alloys",
  "title": "Titanium Alloys",
  "grades": [
   {
    "grade": "Grade 2",
    "std": "Commercially Pure",
    "props": "Good corrosion resistance, formability, weldability",
    "apps": "Heat exchangers, chemical processing, marine components"
   },
   {
    "grade": "Grade 5 (Ti-6Al-4V)",
    "std": "Alpha-Beta",
    "props": "High strength-to-weight ratio, excellent corrosion resistance",
    "apps": "Aerospace structures, aircraft components, medical implants"
   }
  ]
 },
 {
  "id": "tool-die-steel",
  "title": "Tool & Die Steel",
  "grades": [
   {
    "grade": "D2 (1.2379)",
    "std": "ASTM A681 / DIN",
    "props": "High carbon, high chromium, excellent wear resistance",
    "apps": "Cold work dies, punches, cutting tools, forming tools"
   },
   {
    "grade": "H13 (1.2344)",
    "std": "ASTM A681 / DIN",
    "props": "Hot work tool steel, high toughness, good thermal fatigue resistance",
    "apps": "Hot extrusion dies, die casting dies, forging tools"
   },
   {
    "grade": "O1 (1.2510)",
    "std": "ASTM A681 / DIN",
    "props": "Oil-hardening, good toughness and wear resistance",
    "apps": "Blanking dies, forming dies, shear blades"
   },
   {
    "grade": "M2 (High-Speed Steel)",
    "std": "ASTM A600",
    "props": "High red hardness, good wear resistance",
    "apps": "Cutting tools, drills, milling cutters"
   }
  ]
 }
];

export const supplyForms: { form: string; spec: string; apps: string }[] = [
 {
  "form": "Plates & Sheets",
  "spec": "Thickness: 1mm – 300mm; Width: up to 3000mm",
  "apps": "Pressure vessels, structural components, armoured panels"
 },
 {
  "form": "Bars & Rounds",
  "spec": "Diameter: 6mm – 850mm",
  "apps": "Shafts, fasteners, structural members, forgings"
 },
 {
  "form": "Pipes & Tubes",
  "spec": "OD: 4mm – 76mm; Wall: 0.2mm – 7mm",
  "apps": "High-temperature piping, heat exchangers, hydraulic systems"
 },
 {
  "form": "Forgings",
  "spec": "Custom shapes and sizes",
  "apps": "Turbine discs, gears, flanges, custom components"
 }
];
