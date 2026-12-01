export const site = {
  name: "Oakline Remodeling",
  shortName: "Oakline",
  city: "Austin",
  since: 2012,
  // 555-01xx numbers are reserved for fiction, and .example domains never resolve.
  phoneDisplay: "(512) 555-0142",
  phoneHref: "tel:+15125550142",
  email: "hello@oakline.example",
  hours: "Monday to Friday, 7:30 am to 5:30 pm",
  studio: "Design studio visits by appointment, Austin, Texas",
  license: "License no. TX-000000 (placeholder)",
  description:
    "Oakline is a design-build remodeler in Austin, Texas, planning and building kitchens, bathrooms, additions and whole-home renovations since 2012.",
  rating: { score: "5.0", count: "850+" },
} as const;

export const headerNav = [
  { href: "/about/", label: "About" },
  { href: "/services/", label: "Services" },
  { href: "/projects/", label: "Projects" },
  { href: "/contact/", label: "Contact" },
] as const;

export const moreNav = [
  { href: "/areas/", label: "Service areas" },
  { href: "/reviews/", label: "Reviews" },
  { href: "/blog/", label: "Journal" },
  { href: "/financing/", label: "Financing and FAQ" },
] as const;

export const processSteps = [
  {
    title: "Consultation",
    duration: "One visit, about 90 minutes",
    body: "We walk the house with you, measure the rooms in question and ask how you use them on an ordinary weekday. You leave with a straight answer on whether the idea is feasible and what is likely to drive the budget.",
  },
  {
    title: "Design and quote",
    duration: "3 to 8 weeks",
    body: "Floor plans, elevations and a materials schedule, reviewed together over two or three working sessions. The quote is itemized by trade and lists every allowance, so you can see what moves if you change a choice.",
  },
  {
    title: "Permits and schedule",
    duration: "2 to 10 weeks, set by the city",
    body: "We prepare the drawings and file for permits. While they are in review we order long-lead items such as cabinets and windows, then give you a week-by-week calendar before anyone swings a hammer.",
  },
  {
    title: "Build",
    duration: "3 weeks to 7 months",
    body: "One project lead runs your site. Floors and doorways are protected, dust is sealed off, and every Friday you get a written update: what happened, what is next and any decision we need from you.",
  },
  {
    title: "Walkthrough",
    duration: "One visit, plus the punch list",
    body: "We go room by room with a roll of blue tape. Every open item gets a date. You receive a folder with paint colors, finish names, appliance manuals and the terms of your two-year workmanship warranty.",
  },
] as const;
