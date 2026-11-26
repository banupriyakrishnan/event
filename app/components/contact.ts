export const CONTACT = {
  whatsapp: "918056862946",
  phoneDisplay: "+91 80568 62946",
  phoneHref: "tel:+918056862946",
  email: "bbabieunab@gmail.com",
  address: "Kattabomman Street, Pallavaram, Chennai",
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

export const emailLink = (subject: string, body: string) =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
