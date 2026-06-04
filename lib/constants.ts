export const siteConfig = {
  name: "SummitBridge Partners",
  tagline: "Edmonton's partner for more customers and less hassle.",
  description:
    "We help Edmonton and Alberta business owners get more calls, bookings, and customers — through better websites, local Google visibility, and simple systems that save you time.",
  url: "https://summitbridgepartners.ca",
  phone: "+1 (587) 594-8575",
  phoneHref: "tel:+15875948575",
  email: "hello@summitbridgepartners.ca",
  local: {
    city: "Edmonton",
    province: "Alberta",
    provinceAbbr: "AB",
    region: "Greater Edmonton",
    country: "Canada",
  },
  address: {
    city: "Edmonton",
    province: "AB",
    country: "Canada",
  },
  serviceArea: "Edmonton · Greater Edmonton · Alberta",
  serviceAreaExtended: "St. Albert, Sherwood Park, Leduc, Spruce Grove & Alberta-wide",
  edmontonAreas: [
    "Downtown Edmonton",
    "Whyte Avenue",
    "St. Albert",
    "Sherwood Park",
    "Spruce Grove",
    "Leduc",
  ],
  provinces: ["Edmonton & area", "Alberta", "and select projects across Canada"],
  businessHours: "Mon–Fri, 9am–5pm Mountain",
  responseTime: "We reply within 1 business day",
  social: {
    linkedin: "https://linkedin.com",
  },
} as const;

export const trustStats = [
  { value: "Edmonton", label: "Local team you can actually reach" },
  { value: "4–8 wks", label: "Typical website launch time" },
  { value: "1 business day", label: "Average response time" },
] as const;

export const ctas = {
  primary: {
    label: "Book Free Consultation",
    href: "/contact/?intent=consultation",
  },
  secondary: {
    label: "Get Free Website Review",
    href: "/contact/?intent=review",
  },
  phone: {
    label: "Call Us Today",
    href: siteConfig.phoneHref,
  },
} as const;

export const navItems = [
  {
    label: "How We Help",
    href: "/services/",
  },
  {
    label: "Industries",
    href: "/industries/",
  },
  {
    label: "Client Results",
    href: "/case-studies/",
  },
  {
    label: "About",
    href: "/about/",
  },
  {
    label: "Tips & Advice",
    href: "/blog/",
  },
] as const;

export const footerLinks = {
  company: [
    { label: "About Us", href: "/about/" },
    { label: "Contact", href: "/contact/" },
    { label: "Client Results", href: "/case-studies/" },
  ],
  services: [
    { label: "Websites That Get Calls", href: "/services/#websites" },
    { label: "Edmonton Google Visibility", href: "/services/#local-seo" },
    { label: "Save Time on Admin", href: "/services/#automation" },
    { label: "Sell & Book Online", href: "/services/#ecommerce" },
  ],
  industries: [
    { label: "Contractors", href: "/industries/contractors/" },
    { label: "Real Estate", href: "/industries/real-estate/" },
    { label: "Restaurants", href: "/industries/restaurants/" },
    { label: "Dental & Medical", href: "/industries/dentists/" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy/" },
    { label: "Terms of Service", href: "/terms/" },
  ],
} as const;
