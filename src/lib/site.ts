// One place for everything that identifies the site and its owner.
// Change the URL here if the domain ever changes; metadata, sitemap and JSON-LD all read from it.
export const site = {
  url: "https://prakharvarshney.tech",
  name: "Prakhar Varshney",
  jobTitle: "Senior Frontend Engineer",
  title: "Prakhar Varshney · Senior Frontend Engineer",
  description:
    "Prakhar Varshney is a senior frontend engineer with 5+ years of production React, Next.js and TypeScript. Frontend Lead on Cascaid, a healthcare platform. Open to relocation.",
  locale: "en_IN",
  location: "India",
  links: {
    github: "https://github.com/PrakharV10",
    linkedin: "https://www.linkedin.com/in/prakhar-varshney-6b3a92181",
    // Left empty on purpose: set the address you want public, or leave empty to hide the link.
    email: "",
  },
  // Put the PDF in /public (for example /public/resume.pdf) and set "/resume.pdf" here.
  // Empty hides the resume buttons.
  resumeUrl: "",
} as const;

export const sameAs = [site.links.github, site.links.linkedin].filter(Boolean);
