"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

export type Lang = "ge" | "en"

type Dict = Record<string, { ge: string; en: string }>

// UI strings
export const t: Dict = {
  "nav.home": { ge: "მთავარი", en: "Home" },
  "nav.products": { ge: "პროდუქცია", en: "Products" },
  "nav.about": { ge: "ჩვენ შესახებ", en: "About" },
  "nav.menu": { ge: "მენიუ", en: "Menu" },
  "nav.contact": { ge: "კონტაქტი", en: "Contact" },

  "nav.mattresses": { ge: "მატრასები", en: "Mattresses" },
  "nav.beds": { ge: "საწოლები", en: "Beds" },
  "nav.pillows": { ge: "ბალიშები", en: "Pillows" },

  "nav.compare": { ge: "მატრასების შედარება", en: "Compare mattresses" },

  "notFound.title": { ge: "გვერდი ვერ მოიძებნა", en: "Page not found" },
  "notFound.subtitle": {
    ge: "შესაძლოა, ბმული მოძველდა. ყველა მატრასი კატალოგშია.",
    en: "The link may be out of date. All our mattresses are in the catalog.",
  },

  // the start of the WhatsApp messages customers send
  "wa.hello": { ge: "გამარჯობა! მატრასი მაინტერესებს.", en: "Hello! I'm interested in a mattress." },
  "wa.product": { ge: "გამარჯობა! მაინტერესებს მატრასი:", en: "Hello! I'm interested in this mattress:" },

  "compare.hint": {
    ge: "დააჭირეთ სახელს, რომ მატრასი კატალოგში ნახოთ.",
    en: "Press a name to see the mattress in the catalog.",
  },
  "compare.name": { ge: "მატრასი", en: "Mattress" },
  "compare.feel": { ge: "სიმყარე", en: "Firmness" },
  "compare.springs": { ge: "ზამბარა", en: "Springs" },
  "compare.thickness": { ge: "სისქე", en: "Thickness" },
  "compare.price": { ge: "ფასი", en: "Price" },
  "compare.springsHelp": {
    ge: "შეფუთული ზამბარა: თითოეული ზამბარა ცალკეა და ცალ-ცალკე მუშაობს. ბონელის ზამბარა: ზამბარები ერთმანეთზეა გადაბმული.",
    en: "Pocket springs: each spring is separate and works on its own. Bonnell springs: the springs are joined together.",
  },
  "compare.unknown": { ge: "სადაც „—“ წერია, დაგვიკავშირდით და გეტყვით.", en: "Where you see “—”, contact us and we will tell you." },
  "feel.soft": { ge: "რბილი", en: "Soft" },
  "feel.mediumSoft": { ge: "საშუალოდ რბილი", en: "Medium-soft" },
  "feel.medium": { ge: "საშუალოდ მყარი", en: "Medium-firm" },
  "feel.firm": { ge: "მყარი", en: "Firm" },
  "feel.twoSides": { ge: "რბილი და მყარი მხარე", en: "One soft, one firmer side" },
  "springs.pocket": { ge: "შეფუთული ზამბარები", en: "Pocket springs" },
  "springs.bonnell": { ge: "ბონელის ზამბარები", en: "Bonnell springs" },
  "unit.cm": { ge: "სმ", en: "cm" },

  "soon.title": { ge: "მალე", en: "Coming Soon" },
  "soon.subtitle": {
    ge: "კოლექცია მალე დაემატება.",
    en: "This collection is on its way.",
  },

  "hero.headline": { ge: "იდეალური ძილის ხელოვნება", en: "The Art of Perfect Sleep" },
  "festive.greeting": { ge: "გილოცავთ ახალ წელს!", en: "Happy New Year!" },
  "hero.subtitle": { ge: "პრემიუმ ხარისხი", en: "Premium Quality" },
  "hero.body": {
    ge: "საქართველოში დამზადებული პრემიუმ მატრასები — შექმნილია იდეალური ძილისთვის.",
    en: "Premium mattresses crafted in Georgia — designed for the perfect night's sleep.",
  },
  "hero.catalog": { ge: "კატალოგის ნახვა", en: "View Catalog" },
  "hero.whatsapp": { ge: "WhatsApp", en: "WhatsApp" },

  "why.title": { ge: "რატომ ჩვენ", en: "Why Choose Us" },
  "why.ortho.title": { ge: "ორთოპედიული მხარდაჭერა", en: "Orthopedic Support" },
  "why.ortho.body": {
    ge: "ხერხემლის სწორი პოზიცია და ღამის სრული დასვენება.",
    en: "Proper spinal alignment for complete overnight rest.",
  },
  "why.materials.title": { ge: "იცით, რა არის შიგნით", en: "You know what is inside" },
  "why.materials.body": {
    ge: "შეფუთული ან ბონელის ზამბარები, ნაბადი და ღრუბელი. თითოეული მოდელის ფენები კატალოგშია ჩამოთვლილი.",
    en: "Pocket or Bonnell springs, felt and foam. The catalog lists the layers of each model.",
  },
  "why.made.title": { ge: "საქართველოში დამზადებული", en: "Made in Georgia" },
  "why.made.body": {
    ge: "ადგილობრივი ხელოსნობა, გლობალური ხარისხის სტანდარტი.",
    en: "Local craftsmanship, global standard of quality.",
  },

  "featured.title": { ge: "ჩვენი მატრასები", en: "Our Mattresses" },
  "featured.note": {
    ge: "სურათები ვიზუალიზაციაა. რეალური ფოტოები ნახეთ კატალოგში.",
    en: "Pictures are visualisations. See the real photos in the catalog.",
  },
  "featured.open": { ge: "კატალოგში გახსნა", en: "Open in Catalog" },

  "stats.products": { ge: "პროდუქტი", en: "Products" },
  "stats.quality": { ge: "ხარისხი", en: "Quality" },
  "stats.delivery": { ge: "მიწოდება", en: "Delivery" },
  "stats.fast": { ge: "სწრაფი", en: "Fast" },

  "catalog.back": { ge: "მთავარზე დაბრუნება", en: "Back to Home" },
  "catalog.collection": { ge: "კოლექცია 2026", en: "Collection 2026" },
  "catalog.tagline": { ge: "შექმნილია იდეალური ძილისთვის", en: "Crafted for perfect sleep" },
  "catalog.photoSoon": { ge: "სანიმუშო სურათი, რეალური ფოტო მალე", en: "Sample picture, real photo coming soon" },
  "catalog.turn": { ge: "გადაფურცლეთ ან აირჩიეთ მატრასი სიიდან", en: "Turn the page or choose a mattress from the list" },
  "catalog.prev": { ge: "წინა გვერდი", en: "Previous page" },
  "catalog.next": { ge: "შემდეგი გვერდი", en: "Next page" },
  "catalog.choose": { ge: "აირჩიეთ მატრასი", en: "Choose a mattress" },
  "catalog.studio": { ge: "ვიზუალიზაცია", en: "Visualisation" },
  "catalog.realPhoto": { ge: "რეალური ფოტო", en: "Real photo" },
  "catalog.price": { ge: "ფასი (₾)", en: "Price (₾)" },
  "catalog.call": { ge: "დარეკვა", en: "Call" },
  "catalog.contactPrice": { ge: "დაგვიკავშირდით ფასისთვის", en: "Contact for price" },
  "catalog.sale": { ge: "ფასდაკლება", en: "On Sale" },

  "calc.width": { ge: "სიგანე (სმ)", en: "Width (cm)" },
  "calc.length": { ge: "სიგრძე (სმ)", en: "Length (cm)" },
  "calc.onePerson": { ge: "1 ადამიანი", en: "1 person" },
  "calc.retail": { ge: "საცალო ფასი", en: "Retail price" },
  "calc.contact": { ge: "ამ ზომაზე დაგვიკავშირდით", en: "Contact us for this size" },
  "catalog.warranty": {
    ge: "გარანტია 2 წელი, რესურსი 10 წელი (სწორი მოვლის შემთხვევაში).",
    en: "2-year warranty, 10-year expected life (with proper care).",
  },
  "catalog.customSize": {
    ge: "არასტანდარტულ ზომაზე ითვლება მომდევნო დიდი ზომის ფასი.",
    en: "A custom size costs the same as the next size up.",
  },

  "about.title": { ge: "ჩვენ შესახებ", en: "About Us" },
  "about.body": {
    ge: "მატრას ჯორჯია — პრემიუმ მატრასების მწარმოებელი, დაფუძნებული თბილისში. თითოეული მოდელის ფენები და ფასები კატალოგში შეგიძლიათ ნახოთ.",
    en: "Matrass Georgia is a premium mattress manufacturer based in Tbilisi. You can see the layers and prices of each model in the catalog.",
  },
  "about.quality.title": { ge: "ხარისხი", en: "Quality" },
  "about.quality.body": {
    ge: "ყოველი დეტალი დახვეწილია სრულყოფილებამდე.",
    en: "Every detail refined to perfection.",
  },
  "about.comfort.title": { ge: "კომფორტი", en: "Comfort" },
  "about.comfort.body": {
    ge: "შექმნილია მშვიდი და ღრმა ძილისთვის.",
    en: "Designed for calm and restorative sleep.",
  },
  "about.georgian.title": { ge: "ქართული წარმოება", en: "Georgian-made" },
  "about.georgian.body": {
    ge: "ამაყად დამზადებული საქართველოში.",
    en: "Proudly manufactured in Georgia.",
  },

  "contact.title": { ge: "დაგვიკავშირდით", en: "Get in Touch" },
  "contact.address": { ge: "ტარიელ ფუტკარაძის 2, თბილისი", en: "Tariel Putkaradze St. 2, Tbilisi" },
  "contact.call": { ge: "დარეკვა", en: "Call" },
  "contact.name": { ge: "სახელი", en: "Name" },
  "contact.phone": { ge: "ტელეფონი", en: "Phone" },
  "contact.message": { ge: "შეტყობინება", en: "Message" },
  "contact.map": { ge: "რუკაზე ნახვა", en: "Open the map" },
  "contact.send": { ge: "გაგზავნა WhatsApp-ით", en: "Send on WhatsApp" },
  "contact.sent": {
    ge: "შეტყობინება მზადაა — დააჭირეთ გაგზავნას WhatsApp-ში. თუ არ გაიხსნა, დაგვირეკეთ.",
    en: "Your message is ready — press send in WhatsApp. If it didn't open, please call us.",
  },

  "admin.title": { ge: "ფასების შეცვლა", en: "Edit prices" },
  "admin.password": { ge: "პაროლი", en: "Password" },
  "admin.signIn": { ge: "შესვლა", en: "Sign in" },
  "admin.signOut": { ge: "გასვლა", en: "Sign out" },
  "admin.wrong": { ge: "პაროლი არასწორია.", en: "Wrong password." },
  "admin.setup": {
    ge: "ეს გვერდი ჯერ არ არის გამართული. მიმართეთ საიტის ადმინისტრატორს.",
    en: "This page is not set up yet. Ask the person who runs the website.",
  },
  "admin.help": {
    ge: "აირჩიეთ მატრასი და შეცვალეთ ფასი ლარში. ცარიელი უჯრა ნიშნავს, რომ ეს ზომა არ იყიდება.",
    en: "Choose a mattress and change the price in lari. An empty box means that size is not sold.",
  },
  "admin.width": { ge: "სიგანე", en: "Width" },
  "admin.length": { ge: "სიგრძე", en: "Length" },
  "admin.anyLength": { ge: "ნებისმიერი სიგრძე", en: "Any length" },
  "admin.anyNote": {
    ge: "ახლა ამ მატრასს ფასი მხოლოდ სიგანით აქვს. თუ 190 ან 200 სიგრძის ფასებს ჩაწერთ, შეავსეთ ყველა სიგანე. შემდეგ საიტზე ეს ახალი ფასები გამოჩნდება.",
    en: "This mattress is priced by width only for now. If you enter prices for length 190 or 200, fill in every width. The site will then show those new prices.",
  },
  "admin.empty": { ge: "ერთი ფასი მაინც უნდა დარჩეს:", en: "At least one price must stay:" },
  "admin.missing": { ge: "შეავსეთ 190 ან 200 ამ სიგანეებისთვის:", en: "Fill in 190 or 200 for these widths:" },
  "admin.changes": { ge: "შეცვლილია:", en: "Changed:" },
  "admin.noChanges": { ge: "ცვლილება არ არის", en: "No changes" },
  "admin.review": { ge: "შემოწმება", en: "Review" },
  "admin.check": { ge: "შეამოწმეთ ცვლილებები", en: "Check your changes" },
  "admin.big": { ge: "დიდი ცვლილება, გადაამოწმეთ", en: "Big change, please check" },
  "admin.removed": { ge: "აღარ იყიდება", en: "no longer sold" },
  "admin.added": { ge: "ახალი", en: "new" },
  "admin.save": { ge: "საიტზე შენახვა", en: "Save to the site" },
  "admin.saving": { ge: "ინახება…", en: "Saving…" },
  "admin.back": { ge: "უკან", en: "Back" },
  "admin.undo": { ge: "ცვლილებების გაუქმება", en: "Discard changes" },
  "admin.saved": { ge: "შენახულია. ახალი ფასები უკვე საიტზეა.", en: "Saved. The new prices are on the site." },
  "admin.failed": {
    ge: "ვერ შეინახა. საიტზე ძველი ფასები დარჩა. სცადეთ თავიდან.",
    en: "Not saved. The site still has the old prices. Please try again.",
  },
  "admin.expired": { ge: "ვერ შეინახა: თავიდან შედით სისტემაში.", en: "Not saved: please sign in again." },

  "footer.premium": { ge: "პრემიუმ ხარისხი", en: "Premium Quality" },
  "footer.rights": { ge: "ყველა უფლება დაცულია", en: "All rights reserved" },
}

const LangContext = createContext<{
  lang: Lang
  setLang: (l: Lang) => void
  tr: (key: string) => string
}>({ lang: "ge", setLang: () => {}, tr: (k) => k })

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ge")

  useEffect(() => {
    const stored = localStorage.getItem("matrass-lang") as Lang | null
    if (stored === "ge" || stored === "en") setLangState(stored)
  }, [])

  // screen readers and browser translation follow this
  useEffect(() => {
    document.documentElement.lang = lang === "ge" ? "ka" : "en"
  }, [lang])

  const setLang = (l: Lang) => {
    setLangState(l)
    localStorage.setItem("matrass-lang", l)
  }

  const tr = (key: string) => t[key]?.[lang] ?? key

  return <LangContext.Provider value={{ lang, setLang, tr }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
