export type Language = "en"|"es"|"de"|"fr"|"hi";
export const t = (key: string, lang: Language = "en") => {
  const dict: Record<Language, Record<string,string>> = {
    en: { subscribe: "Subscribe", newsletter_title: "Get updates and special offers" },
    es: { subscribe: "Suscribirse", newsletter_title: "Recibe novedades y ofertas" },
    de: { subscribe: "Abonnieren", newsletter_title: "Erhalte Updates und Angebote" },
    fr: { subscribe: "S'abonner", newsletter_title: "Recevez des offres" },
    hi: { subscribe: "सदस्यता लें", newsletter_title: "अपडेट्स और ऑफर पाएं" },
  };
  return dict[lang][key] || key;
};
