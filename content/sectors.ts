// All copy on this file is the original text from teko.com.pk (sector pages and their product detail pages), typos fixed only.
export type Row = { name: string; products: string; apps: string };
export type ProductGroup = { id: string; title: string; intro: string; rows: Row[]; legacy: string[] };
export type Sector = {
  slug: string; name: string; short: string; tone: "sky" | "red" | "paper" | "ink"; icon: string; kicker: string;
  headline: [string, string]; overview: string;
  capabilities: { name: string; text: string }[];
  solutions: { name: string; text: string; apps: string }[];
  advantages: { name: string; text: string }[];
  groups: ProductGroup[];
  principals?: { name: string; field: string; products: string }[];
  oldUrls: string[];
};
export const sectors: Sector[] = [
 {
  "slug": "strategic-government",
  "name": "Strategic & Government Solutions",
  "short": "Strategic & Government",
  "tone": "sky",
  "icon": "shield",
  "kicker": "01",
  "headline": [
   "Strategic & Government",
   "Solutions"
  ],
  "overview": "Teko Global Vision Group provides precision engineering and global sourcing solutions for Pakistan's strategic and government sectors. With 25 years of deep presence in China and official representative status for leading manufacturers, we deliver high-quality components, systems, and technology to government organizations and strategic institutions. Our integrated group structure—including Teko Global Vision (Pakistan), Tianjin Hanex Technology (China), Foshan H&T World (Hong Kong), and Tashkur Logistics (Pakistan)—ensures end-to-end control from sourcing to delivery.",
  "capabilities": [
   {
    "name": "Precision Manufacturing",
    "text": "High-precision components manufactured to international quality standards (ISO, MIL-SPEC, ASTM)"
   },
   {
    "name": "Global Sourcing",
    "text": "Direct access to leading manufacturers in China, Europe, and USA through our 25-year network"
   },
   {
    "name": "Quality Assurance",
    "text": "Full material traceability, certification, and testing for all supplied components"
   }
  ],
  "solutions": [
   {
    "name": "Land Systems Support",
    "text": "Supply of precision components and systems for land-based platforms, tactical vehicles, and support systems",
    "apps": "Vehicle components, tactical systems, precision parts"
   },
   {
    "name": "Surveillance & Detection Systems",
    "text": "Advanced radar, thermal imaging, night vision, and detection equipment for government applications",
    "apps": "Border surveillance, coastal monitoring, security operations"
   },
   {
    "name": "Communication Systems",
    "text": "Secure and reliable communication solutions including C4I systems and encryption technology",
    "apps": "Tactical communication, command and control, secure data transmission"
   }
  ],
  "advantages": [
   {
    "name": "25 Years Deep in China",
    "text": "Direct access to verified manufacturers, established relationships, competitive pricing"
   },
   {
    "name": "Official Representative",
    "text": "Authorized partner of leading manufacturers – genuine products, warranties, direct support"
   },
   {
    "name": "Security Cleared",
    "text": "Trusted by strategic organizations – full compliance and confidentiality"
   },
   {
    "name": "End-to-End Control",
    "text": "From sourcing to delivery through our integrated group structure"
   }
  ],
  "groups": [
   {
    "id": "land-systems",
    "title": "Land Systems",
    "intro": "Teko supplies precision-manufactured components and systems for land-based platforms, tactical vehicles, and support systems. All products meet rigorous international quality standards.",
    "rows": [
     {
      "name": "Vehicle Components",
      "products": "Chassis components, driveline parts, suspension systems, armoured panels, heavy-duty crankshafts, steering knuckles, ballistic steel solutions",
      "apps": "Tactical vehicles, heavy-duty platforms, specialised transport"
     },
     {
      "name": "Tactical Systems",
      "products": "Command and control solutions, situational awareness systems, decision-making support platforms",
      "apps": "Field operations, coordination systems, strategic planning"
     },
     {
      "name": "Precision Parts",
      "products": "Barrel assemblies, breech mechanisms, firing control systems, recoil mechanisms",
      "apps": "Precision equipment, specialised systems, manufacturing support"
     }
    ],
    "legacy": []
   },
   {
    "id": "surveillance-detection",
    "title": "Surveillance & Detection",
    "intro": "Advanced surveillance and detection systems for government and strategic applications.",
    "rows": [
     {
      "name": "Radar Systems",
      "products": "Ground-based surveillance radars, naval radars, airborne radars, transmitters, receivers, antennas, signal processing units",
      "apps": "Border surveillance, coastal monitoring, airspace management"
     },
     {
      "name": "Thermal Imaging",
      "products": "High-resolution thermal cameras, thermal sights, vehicle-mounted thermal systems, handheld thermal imagers",
      "apps": "Surveillance operations, target acquisition, reconnaissance"
     },
     {
      "name": "Night Vision",
      "products": "Generation 3+ night vision devices, weapon sights, vehicle night vision systems, surveillance scopes",
      "apps": "Night operations, covert surveillance, security operations"
     }
    ],
    "legacy": []
   },
   {
    "id": "communication-systems",
    "title": "Communication Systems",
    "intro": "Secure and reliable communication solutions for government and strategic applications.",
    "rows": [
     {
      "name": "Secure Communication Systems",
      "products": "Manpack radios, vehicular communication systems, base station equipment, tactical satellite terminals",
      "apps": "Tactical communication, command and control, secure data transmission"
     },
     {
      "name": "C4I Systems",
      "products": "Command and control systems, real-time situational awareness platforms, joint operations coordination systems",
      "apps": "Operational command, situational awareness, joint force coordination"
     },
     {
      "name": "Encryption Technology",
      "products": "Frequency hopping systems, anti-jamming equipment, encryption modules, secure data links",
      "apps": "Secure voice and data transmission, anti-eavesdropping, electronic protection"
     }
    ],
    "legacy": []
   },
   {
    "id": "aerospace-avionics",
    "title": "Aerospace & Avionics",
    "intro": "High-reliability components and systems for aerospace platforms and UAVs.",
    "rows": [
     {
      "name": "Avionics Modules",
      "products": "Navigation systems, flight control computers, communication modules, display systems, mission computers",
      "apps": "Aircraft platforms, UAVs, aerospace systems"
     },
     {
      "name": "Ground Support Equipment",
      "products": "Test equipment, diagnostic tools, maintenance systems, ground power units",
      "apps": "Aircraft maintenance, system testing, ground operations"
     },
     {
      "name": "UAV Components",
      "products": "Airframes, propulsion systems, payload integration systems, autopilot systems, communication links",
      "apps": "Unmanned aerial vehicles, reconnaissance drones"
     }
    ],
    "legacy": []
   }
  ],
  "oldUrls": [
   "/defence/",
   "/cables-connectors-enclosures/"
  ]
 },
 {
  "slug": "energy-infrastructure",
  "name": "Energy & Infrastructure",
  "short": "Energy & Infrastructure",
  "tone": "red",
  "icon": "bolt",
  "kicker": "02",
  "headline": [
   "Energy &",
   "Infrastructure"
  ],
  "overview": "Teko Global Vision Group delivers advanced energy infrastructure technology through our integrated sourcing network. We serve Pakistan's power generation, transmission, and distribution sectors with high-quality equipment and systems. Our capabilities span conventional and renewable energy, grid modernization, and critical infrastructure support, ensuring reliable and efficient energy delivery.",
  "capabilities": [
   {
    "name": "Energy Generation Support",
    "text": "Equipment and materials for conventional and renewable energy generation"
   },
   {
    "name": "Transmission & Distribution",
    "text": "Critical equipment for power transmission and distribution networks"
   },
   {
    "name": "Grid Modernization",
    "text": "Advanced systems for smart grid applications and power quality management"
   },
   {
    "name": "Specialized Materials",
    "text": "High-grade alloys and specialized materials for energy infrastructure"
   },
   {
    "name": "Logistics Integration",
    "text": "Seamless logistics through Tashkur Logistics for project delivery"
   }
  ],
  "solutions": [
   {
    "name": "Energy Generation",
    "text": "Equipment and materials for power generation plants, including turbines, generators, control systems, and safety systems",
    "apps": "Energy, thermal, and renewable generation"
   },
   {
    "name": "Transmission & Distribution",
    "text": "Transformers, switchgear, circuit breakers, insulators, and transmission line components",
    "apps": "Transmission substations, distribution networks, grid infrastructure"
   },
   {
    "name": "Grid Modernization",
    "text": "SCADA systems, protection relays, power quality monitoring, and automation solutions",
    "apps": ""
   },
   {
    "name": "Renewable Energy",
    "text": "Solar systems, wind energy, hybrid solutions, and energy storage systems",
    "apps": "Utility-scale renewable projects, distributed generation, off-grid solutions"
   }
  ],
  "advantages": [
   {
    "name": "Direct Global Sourcing",
    "text": "Access to leading equipment manufacturers at competitive prices"
   },
   {
    "name": "Integrated Logistics",
    "text": "Tashkur Logistics ensures timely delivery and customs clearance"
   },
   {
    "name": "Technical Support",
    "text": "Installation, commissioning, and after-sales service"
   },
   {
    "name": "25+ Years Experience",
    "text": "Proven track record in Pakistan's energy sector"
   }
  ],
  "groups": [
   {
    "id": "energy-generation",
    "title": "Energy Generation",
    "intro": "Specialized equipment for energy generation applications.",
    "rows": [
     {
      "name": "Generation Plant Equipment",
      "products": "Turbines, generators, control systems, safety systems, instrumentation and control equipment",
      "apps": "Power generation plants, industrial power, co-generation"
     },
     {
      "name": "Safety Systems",
      "products": "Emergency shutdown systems, containment systems, monitoring equipment, safety interlock systems",
      "apps": "Plant safety, emergency preparedness, system protection"
     },
     {
      "name": "Special Materials",
      "products": "High-grade alloys, radiation shielding materials, specialized materials",
      "apps": "Critical component manufacturing, plant infrastructure"
     }
    ],
    "legacy": [
     "/optical-component/",
     "/automation/",
     "/power-supplies/"
    ]
   },
   {
    "id": "transmission-distribution",
    "title": "Transmission & Distribution",
    "intro": "Critical equipment for power transmission and distribution networks.",
    "rows": [
     {
      "name": "Transformers",
      "products": "Power transformers (up to 132 kV), distribution transformers, special transformers, transformer components",
      "apps": "Transmission substations, distribution networks, industrial power supply"
     },
     {
      "name": "Switchgear",
      "products": "Medium voltage switchgear (up to 38 kV), low voltage switchgear, metal-enclosed switchgear",
      "apps": "Power distribution, circuit protection, substation control"
     },
     {
      "name": "Circuit Breakers",
      "products": "Vacuum circuit breakers, SF6 circuit breakers, air circuit breakers, high-voltage circuit breakers",
      "apps": "Fault protection, grid protection, substation switching"
     }
    ],
    "legacy": [
     "/transformers/",
     "/switchgear/",
     "/circuit-breakers/",
     "/circuit-breakers-2/"
    ]
   },
   {
    "id": "grid-modernization",
    "title": "Grid Modernization",
    "intro": "Advanced systems for grid modernization and smart grid applications.",
    "rows": [
     {
      "name": "SCADA Systems",
      "products": "Supervisory Control and Data Acquisition systems, RTUs, communication infrastructure, control center software",
      "apps": "Grid monitoring and control, real-time data acquisition, distribution automation"
     },
     {
      "name": "Protection Relays",
      "products": "Distance protection relays, overcurrent relays, differential protection relays, backup protection relays",
      "apps": "Grid protection, fault detection, asset protection"
     },
     {
      "name": "Power Quality Monitoring",
      "products": "Harmonics analysis systems, voltage sag detectors, power factor monitors, power quality recorders",
      "apps": "Power quality management, grid stability, compliance monitoring"
     }
    ],
    "legacy": [
     "/scada-systems/",
     "/protection-relays/",
     "/power-quality-monitoring/"
    ]
   },
   {
    "id": "renewable-energy",
    "title": "Renewable Energy",
    "intro": "Complete renewable energy solutions for Pakistan's clean energy transition.",
    "rows": [
     {
      "name": "Solar Systems",
      "products": "PV panels, inverters, mounting structures, monitoring systems, battery energy storage systems",
      "apps": "Utility-scale solar farms, commercial solar, residential solar, hybrid systems"
     },
     {
      "name": "Wind Energy",
      "products": "Wind turbine components, wind turbines, gearboxes, generators, control systems",
      "apps": "Utility-scale wind farms, distributed wind generation"
     },
     {
      "name": "Hybrid Solutions",
      "products": "Solar-wind hybrid systems, solar-storage systems, wind-storage systems, off-grid systems",
      "apps": "Reliable power supply, remote area electrification, industrial power backup"
     }
    ],
    "legacy": [
     "/solar-systems/",
     "/wind-energy/",
     "/hybrid-solutions/"
    ]
   }
  ],
  "oldUrls": [
   "/power/",
   "/position-speed-and-acceleration-measurement/"
  ]
 },
 {
  "slug": "healthcare-medical",
  "name": "Healthcare & Medical Technology",
  "short": "Healthcare & Medical",
  "tone": "paper",
  "icon": "pulse",
  "kicker": "03",
  "headline": [
   "Healthcare & Medical",
   "Technology"
  ],
  "overview": "Teko Global Vision Group is expanding into cancer medicine and oncology, leveraging our 25-year legacy and deep sourcing network in China. As the official agent for leading Chinese medical device manufacturers, we supply world-class diagnostic, therapeutic, and hospital equipment to healthcare institutions. Our vision is to support Pakistan's fight against cancer by providing the world's most advanced medical technology.",
  "capabilities": [
   {
    "name": "Radiotherapy Solutions",
    "text": "Advanced radiation therapy equipment for cancer treatment"
   },
   {
    "name": "Diagnostic Imaging",
    "text": "Comprehensive imaging solutions from MRI to ultrasound"
   },
   {
    "name": "Cancer Medicine",
    "text": "Cyclotrons, gamma cameras, and radiopharmaceuticals"
   },
   {
    "name": "Hospital Equipment",
    "text": "Complete hospital furniture and equipment solutions"
   },
   {
    "name": "Official Agent Status",
    "text": "Authorized representative of leading Chinese medical device manufacturers"
   }
  ],
  "solutions": [
   {
    "name": "Radiotherapy",
    "text": "Linear Accelerators (LINACs), Brachytherapy Systems, Treatment Planning Systems",
    "apps": "External beam radiation therapy, internal radiation therapy, cancer treatment"
   },
   {
    "name": "Diagnostic Imaging",
    "text": "MRI, CT, PET-CT, SPECT-CT, Ultrasound, Mammography",
    "apps": "Diagnosis, screening, treatment monitoring"
   },
   {
    "name": "Cancer Medicine",
    "text": "Cyclotrons, Gamma Cameras, Radiopharmaceuticals, Production Equipment",
    "apps": ""
   },
   {
    "name": "Hospital Equipment",
    "text": "Hospital Beds, ICU Equipment, Surgical Equipment, Laboratory Equipment, Sterilization Equipment",
    "apps": "Patient care, intensive care, surgery, laboratory, infection control"
   }
  ],
  "advantages": [
   {
    "name": "Direct China Sourcing",
    "text": "Access to world-class medical device manufacturers"
   },
   {
    "name": "Official Agent Status",
    "text": "Genuine products, full warranties, OEM technical support"
   },
   {
    "name": "Integrated Logistics",
    "text": "Tashkur Logistics ensures safe and timely delivery"
   },
   {
    "name": "Complete Lifecycle Support",
    "text": "Installation, commissioning, training, and after-sales support"
   }
  ],
  "groups": [
   {
    "id": "radiotherapy",
    "title": "Radiotherapy",
    "intro": "Advanced radiotherapy equipment for cancer treatment.",
    "rows": [
     {
      "name": "Linear Accelerators (LINACs)",
      "products": "High-energy medical linear accelerators for radiation therapy. Supports 3D-CRT, IMRT, IGRT, and VMAT techniques. Available in low-energy to high-energy configurations.",
      "apps": "External beam radiation therapy, cancer treatment, stereotactic radiosurgery"
     },
     {
      "name": "Brachytherapy Systems",
      "products": "High-dose rate (HDR) and low-dose rate (LDR) brachytherapy systems. Includes afterloaders, applicators, treatment planning software.",
      "apps": "Internal radiation therapy, gynecological cancers, prostate cancer, breast cancer"
     },
     {
      "name": "Treatment Planning Systems",
      "products": "Advanced software for radiation treatment planning. Includes 3D conformal planning, IMRT optimization, dose calculation algorithms.",
      "apps": "Treatment planning, dose optimization, quality assurance"
     }
    ],
    "legacy": [
     "/brachytherapy-systems/",
     "/treatment-planning-systems/"
    ]
   },
   {
    "id": "diagnostic-imaging",
    "title": "Diagnostic Imaging",
    "intro": "Advanced diagnostic imaging equipment.",
    "rows": [
     {
      "name": "MRI Machines",
      "products": "1.5T and 3.0T systems, wide-bore options, helium-free MRI (revolutionary technology – lower operational costs)",
      "apps": "Diagnostic imaging, neurological imaging, musculoskeletal imaging, cardiac imaging"
     },
     {
      "name": "CT Scanners",
      "products": "16-slice to 256-slice configurations, 128-slice for advanced cardiac and neuro imaging, low-dose protocols",
      "apps": "Diagnostic imaging, trauma imaging, oncology imaging, cardiac imaging"
     },
     {
      "name": "PET-CT Scanners",
      "products": "Hybrid PET-CT systems combining functional and anatomical imaging",
      "apps": "Oncology imaging, cardiology, neurology, treatment monitoring"
     },
     {
      "name": "SPECT-CT Scanners",
      "products": "Hybrid SPECT-CT systems for cancer medicine imaging",
      "apps": "Cancer medicine imaging, oncology, cardiology, neurology"
     },
     {
      "name": "Ultrasound Machines",
      "products": "General imaging ultrasound, cardiac ultrasound, OB/GYN ultrasound, vascular ultrasound, portable systems",
      "apps": "Diagnostic imaging, emergency medicine, obstetrics, cardiology"
     },
     {
      "name": "Mammography Systems",
      "products": "Digital mammography, 3D tomosynthesis, digital breast tomosynthesis",
      "apps": "Breast cancer screening, diagnostic imaging, biopsy guidance"
     }
    ],
    "legacy": [
     "/mri-machines/",
     "/ct-scanners/",
     "/pet-ct-scanners/"
    ]
   },
   {
    "id": "cancer-medicine",
    "title": "Cancer Medicine",
    "intro": "Complete cancer medicine solutions including radiopharmaceuticals and production equipment.",
    "rows": [
     {
      "name": "Cyclotrons",
      "products": "Particle accelerators for on-site production of PET isotopes",
      "apps": "PET isotope production, radiopharmaceutical production, cancer medicine research"
     },
     {
      "name": "Gamma Cameras",
      "products": "Cancer medicine imaging systems for SPECT and planar imaging",
      "apps": "Medicine imaging, oncology, cardiology, neurology"
     },
     {
      "name": "Radiopharmaceuticals",
      "products": "Diagnostic radiopharmaceuticals: FDG, PSMA, DOTATATE. Therapeutic radiopharmaceuticals: Lu-177, I-131",
      "apps": "Cancer diagnosis, cancer therapy, medicine treatment"
     },
     {
      "name": "Radiopharmaceutical Production Equipment",
      "products": "Gallium-68 generators, radiopharmaceutical synthesis modules, dispensing systems, quality control systems",
      "apps": "On-site radiopharmaceutical production, quality control, clinical supply"
     }
    ],
    "legacy": []
   },
   {
    "id": "hospital-equipment",
    "title": "Hospital Equipment",
    "intro": "Complete hospital furniture and equipment solutions",
    "rows": [
     {
      "name": "Hospital Beds",
      "products": "ICU beds (electric, with CPR function), general ward beds, maternity beds, pediatric beds, bariatric beds",
      "apps": "Intensive care, general wards, maternity, pediatrics"
     },
     {
      "name": "ICU Equipment",
      "products": "Patient monitors, ventilators, infusion pumps, syringe pumps, defibrillators",
      "apps": "Intensive care, critical care, emergency medicine"
     },
     {
      "name": "Surgical Equipment",
      "products": "Operating tables, surgical lights, electrosurgical units, anesthesia machines, surgical booms and pendants",
      "apps": "Operating theaters, surgical departments"
     },
     {
      "name": "Laboratory Equipment",
      "products": "Blood analyzers, centrifuges, microscopes, pathology equipment, laboratory benches",
      "apps": "Clinical laboratories, pathology, research"
     },
     {
      "name": "Sterilization Equipment",
      "products": "Autoclaves, washer-disinfectors, ethylene oxide sterilizers, plasma sterilizers",
      "apps": "CSSD, infection control, surgical instrument sterilization"
     }
    ],
    "legacy": []
   }
  ],
  "principals": [
   {
    "name": "Shinva Medical",
    "field": "Infection Control & Sterilization",
    "products": "Autoclaves, sterilizers, washer-disinfectors, CSSD turnkey solutions"
   },
   {
    "name": "CNNC Stable Isotopes",
    "field": "Cancer Medicine",
    "products": "Radiopharmaceuticals, stable isotopes, cyclotrons, production equipment"
   },
   {
    "name": "Beijing Wandong Medical (WDM)",
    "field": "Medical Imaging",
    "products": "MRI, CT, DR, mammography, ultrasound, mobile X-ray"
   }
  ],
  "oldUrls": [
   "/medical-new/",
   "/brachytherapy-systems/"
  ]
 },
 {
  "slug": "industrial-manufacturing",
  "name": "Industrial & Manufacturing Solutions",
  "short": "Industrial & Manufacturing",
  "tone": "ink",
  "icon": "gear",
  "kicker": "04",
  "headline": [
   "Industrial & Manufacturing",
   "Solutions"
  ],
  "overview": "Teko Global Vision Group supplies advanced industrial equipment and solutions for manufacturing, automation, oil & gas, and heavy industry. With 25 years of deep presence in China and direct access to leading industrial manufacturers, we deliver high-quality machinery, automation systems, and engineering solutions.",
  "capabilities": [
   {
    "name": "Automation & Robotics",
    "text": "CNC machines, industrial robots, and automation systems for manufacturing"
   },
   {
    "name": "Hydraulics & Pneumatics",
    "text": "Complete hydraulic and pneumatic systems and components"
   },
   {
    "name": "Industrial Machinery",
    "text": "Comprehensive range of heavy machinery and material handling equipment"
   },
   {
    "name": "Pumps, Motors & Valves",
    "text": "Wide range of industrial pumps, motors, and valves for process control"
   },
   {
    "name": "Custom Solutions",
    "text": "Custom-engineered industrial equipment for specific applications"
   }
  ],
  "solutions": [
   {
    "name": "Automation & Robotics",
    "text": "CNC machines, industrial robots, PLCs, HMIs, and automation control systems",
    "apps": "Precision manufacturing, material handling, assembly, welding"
   },
   {
    "name": "Hydraulics & Pneumatics",
    "text": "Power packs, pumps, motors, valves, cylinders, and compressed air systems",
    "apps": "Construction, material handling, industrial machinery"
   },
   {
    "name": "Industrial Machinery",
    "text": "Heavy machinery, material handling equipment, and specialized industrial equipment",
    "apps": "Construction, mining, manufacturing, logistics"
   },
   {
    "name": "Pumps, Motors & Valves",
    "text": "Centrifugal pumps, positive displacement pumps, AC/DC motors, industrial valves",
    "apps": "Water treatment, chemical processing, oil & gas, power plants"
   },
   {
    "name": "High-Grade Materials",
    "text": "Alloy steel, stainless steel, superalloys, titanium, and tool steel",
    "apps": "Critical components, high-temperature applications, corrosion-resistant service"
   }
  ],
  "advantages": [
   {
    "name": "25 Years Deep in China",
    "text": "Direct access to leading industrial manufacturers"
   },
   {
    "name": "Official Representative",
    "text": "Authorized partner of leading industrial equipment manufacturers"
   },
   {
    "name": "Integrated Logistics",
    "text": "Tashkur Logistics ensures timely delivery"
   },
   {
    "name": "Custom Engineering",
    "text": "Capability to provide custom-engineered solutions"
   },
   {
    "name": "Full Quality Assurance",
    "text": "Comprehensive testing and certification"
   }
  ],
  "groups": [
   {
    "id": "automation-robotics",
    "title": "Automation & Robotics",
    "intro": "Advanced automation and robotics solutions for industrial manufacturing.",
    "rows": [
     {
      "name": "CNC Machines",
      "products": "CNC mills, CNC lathes, multi-axis machining centers, CNC grinders, CNC EDM machines",
      "apps": "Precision manufacturing, aerospace components, automotive parts, mold making"
     },
     {
      "name": "Industrial Robots",
      "products": "Articulated robots, SCARA robots, collaborative robots, Cartesian robots, delta robots",
      "apps": "Material handling, welding, assembly, painting, palletizing"
     },
     {
      "name": "Automation Systems",
      "products": "PLCs, HMIs, sensors, actuators, control systems, VFD panels",
      "apps": "Process automation, machine control, factory automation, industrial control"
     }
    ],
    "legacy": [
     "/industrial-robots/",
     "/automation-systems/"
    ]
   },
   {
    "id": "hydraulics-pneumatics",
    "title": "Hydraulics & Pneumatics",
    "intro": "Complete hydraulic and pneumatic systems and components.",
    "rows": [
     {
      "name": "Hydraulic Systems",
      "products": "Power packs, hydraulic pumps, hydraulic motors, hydraulic valves, hydraulic accumulators, hydraulic cylinders",
      "apps": "Construction equipment, material handling, industrial machinery, marine applications"
     },
     {
      "name": "Pneumatic Systems",
      "products": "Compressors, pneumatic actuators, pneumatic valves, pneumatic cylinders, compressed air treatment systems",
      "apps": "Factory automation, material handling, packaging, assembly lines"
     },
     {
      "name": "Hydraulic Components",
      "products": "Pumps, valves, cylinders, motors, accumulators, filters, hoses, fittings",
      "apps": "Various industrial applications, mobile hydraulics, stationary hydraulics"
     }
    ],
    "legacy": [
     "/hydraulic-systems/",
     "/pneumatic-systems/",
     "/hydraulic-components/"
    ]
   },
   {
    "id": "pumps-motors-valves",
    "title": "Pumps, Motors & Valves",
    "intro": "Comprehensive range of industrial pumps, motors, and valves.",
    "rows": [
     {
      "name": "Industrial Pumps",
      "products": "Centrifugal pumps, positive displacement pumps, gear pumps, screw pumps, diaphragm pumps, chemical pumps",
      "apps": "Water treatment, chemical processing, oil & gas, power plants, mining"
     },
     {
      "name": "Industrial Motors",
      "products": "AC motors, DC motors, servo motors, stepper motors, high-voltage motors, explosion-proof motors",
      "apps": "Industrial drives, conveyor systems, pump drives, compressor drives"
     },
     {
      "name": "Valves",
      "products": "Gate valves, ball valves, butterfly valves, globe valves, check valves, control valves, safety valves",
      "apps": "Process control, fluid isolation, flow regulation, safety systems"
     }
    ],
    "legacy": [
     "/industrial-pumps/",
     "/industrial-motors/",
     "/valves-2/"
    ]
   },
   {
    "id": "industrial-machinery",
    "title": "Industrial Machinery",
    "intro": "Comprehensive range of industrial machinery.",
    "rows": [
     {
      "name": "Heavy Machinery",
      "products": "Excavators, loaders, bulldozers, cranes, aerial access platforms",
      "apps": "Construction, mining, material handling"
     },
     {
      "name": "Material Handling",
      "products": "Conveyor systems, forklifts, pallet jacks, storage systems, automated guided vehicles",
      "apps": "Warehousing, logistics, manufacturing, distribution centers"
     },
     {
      "name": "Specialized Equipment",
      "products": "Custom-engineered industrial equipment, specialized process machinery, customized manufacturing solutions",
      "apps": "Various industrial processes, custom manufacturing, special applications"
     }
    ],
    "legacy": [
     "/heavy-machinery/",
     "/material-handling/",
     "/specialized-equipment/"
    ]
   }
  ],
  "oldUrls": [
   "/industrial/",
   "/electronic-components/",
   "/oil-gas-2/"
  ]
 }
];

export const getSector = (slug: string) => sectors.find((s) => s.slug === slug)!;
