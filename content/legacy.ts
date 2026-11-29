// Old teko.com.pk pages that had their own text, and the new route that now carries it verbatim.
export type LegacySection = "services" | "industries" | "facilities" | "products";
export const legacyPages: Record<LegacySection, { slug: string; src: string }[]> = {
  services: [
    { slug: "technical-supports", src: "technical-supports" },
    { slug: "installation-commissioning", src: "installation-commissioning" },
    { slug: "repair-services", src: "repair-services" },
    { slug: "forging-machining-services", src: "forging-machining-services" },
    { slug: "supply-chain-services", src: "supply-chain-services" },
  ],
  industries: [
    { slug: "aerospace", src: "aerospace" },
    { slug: "automotive", src: "automotive" },
    { slug: "capital-goods", src: "capital-goods" },
    { slug: "energy", src: "energy" },
    { slug: "railways", src: "railways" },
    { slug: "oil-gas", src: "oil-gas" },
    { slug: "process-industry", src: "process-industry" },
    { slug: "pharmaceutical", src: "pharmaceutical" },
    { slug: "mining-industry", src: "mining-industry" },
  ],
  facilities: [
    { slug: "power-systems-rd-center", src: "power-systems-rd-center" },
    { slug: "information-network-rd-center", src: "information-network-rd-center" },
    { slug: "iot-rd-center", src: "iot-rd-center" },
    { slug: "analysis-technology-research-center", src: "analysis-technology-research-center" },
    { slug: "energy-and-electronics-materials-laboratory", src: "energy-and-electronics-materials-laboratory" },
    { slug: "optical-communications-laboratory", src: "optical-communications-laboratory" },
    { slug: "transmission-devices-laboratory", src: "transmission-devices-laboratory" },
    { slug: "power-device-development-division", src: "power-device-development-division" },
    { slug: "cyber-security-rd-office", src: "cyber-security-rd-office" },
  ],
  products: [
    { slug: "pressure-vessels", src: "pressure-vessels" },
    { slug: "air-amplifier-systems", src: "air-amplifier-systems" },
    { slug: "gas-booster-systems", src: "gas-booster-systems" },
    { slug: "cryogenic-vacuum-systems", src: "cryogenic-vacuum-systems" },
    { slug: "oilfield-products", src: "oilfield-products" },
    { slug: "emi-shielding", src: "emi-shielding" },
    { slug: "flow-pressure-and-level-measurement", src: "flow-pressure-and-level-measurement" },
    { slug: "temperature-and-humidity-measurement", src: "tempeartaure-and-humidity-measurement" },
    { slug: "position-speed-and-acceleration-measurement", src: "position-speed-and-acceleration-measurement" },
    { slug: "force-measurement", src: "force-measurement" },
    { slug: "electrical-measurement", src: "electrical-measurement" },
    { slug: "optical-and-acoustic-measurement", src: "optical-and-acoustic-measurement" },
    { slug: "automation", src: "automation" },
    { slug: "industrial-robotics", src: "industrial-robotics" },
    { slug: "service-robotics", src: "service-robotics" },
    { slug: "application-finder", src: "application-finder" },
  ],
};
export const legacyBase: Record<LegacySection, string> = { services: "/services", industries: "/industries", facilities: "/about/facilities", products: "/products" };
// src slug -> new path, for linking from catalogue lists
export const legacyPathBySrc: Record<string, string> = Object.fromEntries(
  (Object.keys(legacyPages) as LegacySection[]).flatMap((k) => legacyPages[k].map((p) => [p.src, `${legacyBase[k]}/${p.slug}`]))
);
