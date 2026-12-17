// Three website languages: English (default), Amharic and Afaan Oromoo.
// Fixed interface text lives here. Editable content (headings, FAQ, products...) lives in the database
// with an English version plus Amharic and Oromo versions.

export type Lang = "en" | "am" | "om";
export const LANGS: { code: Lang; short: string; name: string; html: string }[] = [
  { code: "en", short: "EN", name: "English", html: "en" },
  { code: "am", short: "አማ", name: "አማርኛ", html: "am" },
  { code: "om", short: "OR", name: "Afaan Oromoo", html: "om" },
];
export const isLang = (v: unknown): v is Lang => v === "en" || v === "am" || v === "om";

type Row = { en: string; am: string; om: string };
const r = (en: string, am: string, om: string): Row => ({ en, am, om });

const UI: Record<string, Row> = {
  "nav.home": r("Home", "መነሻ", "Mana"),
  "nav.catalog": r("Catalog", "ካታሎግ", "Kaataloogii"),
  "nav.about": r("About us", "ስለ እኛ", "Waa’ee keenya"),
  "nav.contact": r("Contact us", "ያግኙን", "Nu qunnamaa"),
  "nav.login": r("Login", "ግባ", "Seeni"),
  "nav.menu": r("Menu", "ምናሌ", "Menyuu"),
  "nav.close": r("Close", "ዝጋ", "Cufi"),
  "nav.call": r("Call", "ይደውሉ", "Bilbilaa"),
  "nav.language": r("Language", "ቋንቋ", "Afaan"),
  "footer.visit": r("Visit us", "ይጎብኙን", "Nu daawwadhaa"),
  "footer.explore": r("Explore", "ያስሱ", "Sakatta’aa"),
  "footer.directions": r("Get directions", "አቅጣጫ ያግኙ", "Kallattii argadhu"),
  "footer.poweredPre": r("Powered by ", "በ ", "Kan hojjete: "),
  "footer.poweredPost": r("", " የተሰራ", ""),
  "hero.dim": r("Dim the room", "የክፍሉን ብርሃን ይቀንሱ", "Ifa kutaa gadi qabsiisi"),
  "hero.candle": r("Candlelight", "የሻማ ብርሃን", "Ifa kaandilaa"),
  "hero.evening": r("Evening", "ምሽት", "Galgala"),
  "hero.gala": r("Gala", "ድግስ", "Ayyaana"),
  "hero.explore": r("Explore", "ያስሱ", "Sakatta’i"),
  "rooms.view": r("View collection", "ስብስቡን ይመልከቱ", "Kolleekshinii ilaali"),
  "showcase.enquire": r("Enquire about this piece", "ስለዚህ ምርት ይጠይቁ", "Waa’ee meeshaa kanaa gaafadhu"),
  "showcase.open": r("Open the full catalog", "ሙሉውን ካታሎግ ይክፈቱ", "Kaataloogii guutuu bani"),
  "cta.browse": r("Browse the catalog", "ካታሎጉን ያስሱ", "Kaataloogii ilaali"),
  "cta.talk": r("Talk to us", "ያነጋግሩን", "Nu waliin haasa’aa"),
  "sizer.length": r("Room length", "የክፍሉ ርዝመት", "Dheerina kutaa"),
  "sizer.width": r("Room width", "የክፍሉ ስፋት", "Bal’ina kutaa"),
  "sizer.height": r("Ceiling height", "የጣሪያ ከፍታ", "Ol-ka’ina kan gubbaa"),
  "sizer.m": r("m", "ሜ", "m"),
  "sizer.cm": r("cm", "ሴ.ሜ", "sm"),
  "sizer.aria": r("Side view of the room with the recommended chandelier height", "የሚመከረው የቻንደሊየር ከፍታ ያለበት የክፍሉ የጎን እይታ", "Ilaalcha cinaa kutaa ol-ka’ina chandelier gorfamu agarsiisu"),
  "sizer.aboutPre": r("About ", "በግምት ", "Dhiyeenyaan "),
  "sizer.aboutPost": r(" wide", " ስፋት", " bal’ina"),
  "sizer.low": r("With a low ceiling, choose a flush or low-hung fixture. ", "ጣሪያው ዝቅተኛ ከሆነ ከጣሪያው ጋር የሚጣበቅ ወይም ዝቅ ብሎ የሚሰቀል መብራት ይምረጡ። ", "Saqqaan gadi aanaa yoo ta’e, ibsaa saqqaatti maxxanu ykn gadi hin gatamne filadhu. "),
  "sizer.advice": r(
    "Hang the lowest point about 2.1 m above the floor, or 75 to 85 cm above a dining table. That leaves roughly {drop} cm of drop from your ceiling. A rule of thumb to start from; we confirm on site.",
    "የመብራቱ ዝቅተኛ ጫፍ ከወለሉ በግምት 2.1 ሜትር፣ ወይም ከመመገቢያ ጠረጴዛ 75 እስከ 85 ሴ.ሜ ከፍታ ላይ ይስቀሉ። ይህም ከጣሪያዎ በግምት {drop} ሴ.ሜ ዝቅ ማለት ነው። ይህ መነሻ መመሪያ ብቻ ነው፤ በቦታው ላይ እናረጋግጣለን።",
    "Ixaa gadii ibsaa dhiyeenyaan mita 2.1 sadarkaa lafaa irraa, ykn dhaabbii nyaataa irraa sm 75 hanga 85 ol kaa’i. Kunis saqqaa keessan irraa dhiyeenyaan sm {drop} gadi bu’uu dha. Kun qajeelfama jalqabaa qofa; bakka jirutti ni mirkaneessina.",
  ),
  "about.prev": r("Previous", "ቀዳሚ", "Duraa"),
  "about.next": r("Next", "ቀጣይ", "Itti aanu"),
  "about.stepOf": r("Step {a} of {b}", "ደረጃ {a} ከ{b}", "Tarkaanfii {a} kan {b}"),
  "contact.visit": r("Visit", "ጎብኙን", "Daawwadhaa"),
  "contact.call": r("Call", "ይደውሉ", "Bilbilaa"),
  "contact.write": r("Write", "ይጻፉ", "Barreessi"),
  "contact.name": r("Your name", "ስምዎ", "Maqaa keessan"),
  "contact.phone": r("Phone", "ስልክ", "Bilbila"),
  "contact.interested": r("I’m interested in", "ፍላጎቴ", "Kan ani barbaadu"),
  "contact.topicInstall": r("Installation and site survey", "ተከላ እና የቦታ ጥናት", "Dhaabbii fi qorannoo bakkaa"),
  "contact.topicOther": r("Something else", "ሌላ", "Kan biraa"),
  "contact.message": r("Your message", "መልእክትዎ", "Ergaa keessan"),
  "contact.placeholder": r("Room size, ceiling height, style, timing…", "የክፍሉ መጠን፣ የጣሪያ ከፍታ፣ ዘይቤ፣ ጊዜ…", "Hammaara kutaa, ol-ka’ina saqqaa, akaakuu, yeroo…"),
  "contact.send": r("Send message", "መልእክት ላክ", "Ergaa ergi"),
  "contact.readyTitle": r("Your email is ready.", "ኢሜይልዎ ተዘጋጅቷል።", "Imeelii keessan qophaa’eera."),
  "contact.readyBody": r(
    "Your mail app should have opened with your message filled in. Press send there and we’ll reply soon. Nothing opened? Write to {email}, or call {phone}.",
    "የኢሜይል መተግበሪያዎ መልእክትዎ ተሞልቶ መከፈት ነበረበት። እዚያ ላክ ይጫኑ፤ በቅርቡ እንመልሳለን። ምንም ካልተከፈተ ለ{email} ይጻፉ ወይም ወደ {phone} ይደውሉ።",
    "Appiliikeeshiniin imeelii keessanii ergaa keessan guutee banamuu qaba ture. Achitti ergi tuquun, yeroo gabaabaa keessatti deebii isiniif kennina. Wanti hin banamne yoo ta’e {email} irratti barreessaa ykn {phone} bilbilaa.",
  ),
  "contact.edit": r("Edit message", "መልእክት አርም", "Ergaa fooyyessi"),
  "contact.about": r("About:", "ስለ፡", "Waa’ee:"),
  "catalog.all": r("All", "ሁሉም", "Hunda"),
  "catalog.loading": r("Loading the collection…", "ስብስቡ በመጫን ላይ…", "Kolleekshiniin fe’amaa jira…"),
  "catalog.failed": r("We couldn’t load the collection.", "ስብስቡን መጫን አልተቻለም።", "Kolleekshinii fe’uu hin dandeenye."),
  "catalog.soon": r("New pieces are arriving soon.", "አዳዲስ ምርቶች በቅርቡ ይመጣሉ።", "Meeshaawwan haaraa dhiyeenyatti ni dhufu."),
  "catalog.nothing": r("Nothing matches that.", "ምንም አልተገኘም።", "Homtuu wal hin simne."),
  "catalog.reset": r("Clear search and filters", "ፍለጋና ማጣሪያዎችን አጽዳ", "Barbaacha fi calaltuu haqi"),
  "catalog.search": r("Search pieces", "ምርቶችን ፈልግ", "Meeshaalee barbaadi"),
  "catalog.sortAz": r("A to Z", "ከ ሀ ወደ ፐ", "A hanga Z"),
  "catalog.sortZa": r("Z to A", "ከ ፐ ወደ ሀ", "Z hanga A"),
  "catalog.saved": r("{n} saved", "{n} ተቀምጧል", "{n} kuufame"),
  "catalog.clear": r("Clear", "አጽዳ", "Haqi"),
  "catalog.enquire": r("Enquire", "ይጠይቁ", "Gaafadhu"),
  "catalog.save": r("Save ♡", "አስቀምጥ ♡", "Kuusi ♡"),
  "catalog.savedHeart": r("Saved ♥", "ተቀምጧል ♥", "Kuufameera ♥"),
  "catalog.close": r("Close", "ዝጋ", "Cufi"),
  "catalog.fallbackDesc": r("Ask us for sizing, materials and finish options.", "ስለ መጠን፣ ቁሳቁስና አጨራረስ አማራጮች ይጠይቁን።", "Waa’ee hammaara, meeshaa fi filannoo xumura nu gaafadhaa."),
  "nf.titlePre": r("This room is ", "ይህ ክፍል ", "Kutaan kun "),
  "nf.titleAccent": r("dark.", "ጨለማ ነው።", "dukkana’eera."),
  "nf.body": r("We couldn’t find the page you’re looking for. Head back and we’ll switch the lights on.", "የሚፈልጉትን ገጽ ማግኘት አልቻልንም። ተመልሰው ይሂዱ፤ መብራቱን እናበራለን።", "Fuula barbaaddan argachuu hin dandeenye. Deebi’aa, ifa ni ibsifna."),
  "nf.home": r("Back to home", "ወደ መነሻ ተመለስ", "Gara mana deebi’i"),
};

const CATEGORY: Record<string, Row> = {
  "Light fixtures": r("Light fixtures", "የመብራት ዕቃዎች", "Meeshaalee ibsaa"),
  "Bathroom appliances": r("Bathroom appliances", "የመታጠቢያ ቤት ዕቃዎች", "Meeshaalee mana qulqullinaa"),
  "Kitchen appliances": r("Kitchen appliances", "የወጥ ቤት ዕቃዎች", "Meeshaalee mana nyaataa"),
};

/** Interface text. Supports {placeholders}. Falls back to English, then the key. */
export function u(lang: Lang, key: string, vars?: Record<string, string | number>): string {
  const row = UI[key];
  let out = row ? row[lang] || row.en : key;
  if (vars) for (const [k, v] of Object.entries(vars)) out = out.replaceAll(`{${k}}`, String(v));
  return out;
}

/** Category names come from the database in English; known ones are shown in the chosen language. */
export const catLabel = (name: string, lang: Lang) => (CATEGORY[name] ? CATEGORY[name][lang] || name : name);

/** Editable site text: reads "key.am" / "key.om" and falls back to the English "key". */
export const tx = (s: Record<string, string>, key: string, lang: Lang) => (lang !== "en" && s[`${key}.${lang}`]) || s[key] || "";

type Translatable = { title: string; body: string | null; titleAm?: string | null; titleOm?: string | null; bodyAm?: string | null; bodyOm?: string | null };
export function ti(it: Translatable, field: "title" | "body", lang: Lang): string {
  const en = (field === "title" ? it.title : it.body) ?? "";
  if (lang === "en") return en;
  const v = lang === "am" ? (field === "title" ? it.titleAm : it.bodyAm) : field === "title" ? it.titleOm : it.bodyOm;
  return v || en;
}
export const td = (p: { desc: string; descAm?: string | null; descOm?: string | null }, lang: Lang) => (lang === "am" ? p.descAm : lang === "om" ? p.descOm : null) || p.desc;
