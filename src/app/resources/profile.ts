import { baseURL } from "@/app/resources";
import { about, person, social } from "./content";

export const engineerProfile = {
  "@type": "Person",
  "@id": `https://${baseURL}/about#person`,
  name: person.name,
  jobTitle: person.role,
  description: about.description,
  url: `https://${baseURL}/about`,
  image: `https://${baseURL}${person.avatar}`,
  knowsAbout: [
    "Computational fluid dynamics (CFD)",
    "Aerospace engineering",
    "Aircraft icing",
    "Vehicle aerodynamics",
    "Multiphase flow",
    "Heat transfer",
    "Simulation software development",
    "OpenFOAM",
  ],
  sameAs: social.map(({ link }) => link).filter((link) => link.startsWith("https://")),
  worksFor: {
    "@type": "Organization",
    name: about.work.experiences[0].company,
  },
};
