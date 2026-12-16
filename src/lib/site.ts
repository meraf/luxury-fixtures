// Single source of truth for contact details. Replace these with the shop's real values
// if they differ from the ones that were on the previous live site.
export const SITE = {
  name: "Luxury Fixtures",
  address: ["Dukem Condominium", "Bishoftu, Ethiopia"],
  phoneDisplay: "+251 900 000 000",
  phoneHref: "+251900000000",
  email: "concierge@luxury-fixtures.com",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d985.7528698652003!2d38.912950!3d8.785137!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwNDcnMDYuNSJOIDM4wrA1NCc0Ni42IkU!5e0!3m2!1sen!2set!4v1780319749313!5m2!1sen!2set",
  directions: "https://www.google.com/maps/dir/?api=1&destination=8.785137,38.912950",
  credit: { label: "Mafi Technologies", href: "https://meraf.github.io" },
} as const;
