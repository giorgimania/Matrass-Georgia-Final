export interface Product {
  slug: string
  nameGe: string
  nameEn: string
  // Only what the owner told us. Left out where he has not said yet; the site then shows a dash or nothing.
  springs?: "pocket" | "bonnell"
  feel?: "soft" | "mediumSoft" | "medium" | "firm" | "twoSides"
  /** cm */
  thickness?: string
  image: string
  realPhoto?: string
  genericPhoto?: boolean
  descEn: string
  descGe: string
  fixedPrice?: number
  contactForPrice?: boolean
  onSale?: boolean
}

// Prices are not here: see lib/prices.ts
const rawProducts: Omit<Product, "image" | "realPhoto" | "genericPhoto">[] = [
  {
    slug: "bio-eco",
    nameGe: "ბიო ეკო",
    nameEn: "Bio Eco",
    springs: "pocket",
    feel: "medium",
    thickness: "26–27",
    descEn:
      "Orthopedic pocket spring mattress, medium-firm, the same on both sides, and both sides can be used. Hotel line: built for weight, standard 120 kg per person. Each side has a 2 cm felt layer (3000 g/m²) bonded to the springs, then 2 cm of soft elastic foam (Turkish Soft, density 28). The edges are 8 cm thick, 16 cm high foam (density 24), bonded to the springs. The cotton-blend fabric is anti-allergenic and anti-bacterial, quilted with foam and synthetic fiber. Thickness: 26–27 cm.",
    descGe:
      "ორთოპედიული მატრასი შეფუთული ზამბარებით. საშუალოდ მყარი, ორივე მხარე ერთნაირია და ორივე გამოიყენება. სასტუმროს ხაზი: წონაზე გათვლილი, სტანდარტი 120 კგ ერთ ადამიანზე. ორივე მხარეს ზამბარებზე მიწებებულია 2 სმ ნაბადი (ქეჩა, 3000 გრ/მ²), შემდეგ კი 2 სმ ელასტიური ღრუბელია (თურქული სოფტი, სიმკვრივე 28). გვერდებზე 8 სმ სისქის და 16 სმ სიმაღლის ღრუბელია (სიმკვრივე 24), ზამბარებზე მიწებებული. ქსოვილი ანტიალერგიული და ანტიბაქტერიულია, ბამბის შემცველობით, მოქსოვილი თელასის ღრუბელთან და სინტეპონთან ერთად. სისქე 26–27 სმ.",
  },
  {
    slug: "bio-memory-orthopedic",
    nameGe: "ბიო მემორი ორთოპედიული",
    nameEn: "Bio Memory Orthopedic",
    springs: "pocket",
    feel: "twoSides",
    thickness: "28–29",
    descEn:
      "Pocket spring mattress with two different sides. The winter side is soft and anatomic: 5 cm of memory foam (density 50) that follows the shape of the body. The summer side is firmer: 2 cm of elastic foam (density 28). Under both is a 2 cm felt layer (3000 g/m²) bonded to the springs. The edges are 8 cm thick, 16 cm high foam (density 24), bonded to the springs. The cotton-blend fabric is anti-allergenic and anti-bacterial, quilted with foam and synthetic fiber. Thickness: 28–29 cm.",
    descGe:
      "ანატომიურ-ორთოპედიული მატრასი შეფუთული ზამბარებით და ორი განსხვავებული მხარით. ზამთრის მხარე რბილი და ანატომიურია: 5 სმ მემორი ღრუბელი (სიმკვრივე 50), რომელიც სხეულის ფორმას იღებს. ზაფხულის მხარე უფრო მკვრივია: 2 სმ ელასტიური ღრუბელი (სიმკვრივე 28). ორივეს ქვეშ ზამბარებზე მიწებებულია 2 სმ ნაბადი (ქეჩა, 3000 გრ/მ²). გვერდებზე 8 სმ სისქის და 16 სმ სიმაღლის ღრუბელია (სიმკვრივე 24), ზამბარებზე მიწებებული. ქსოვილი ანტიალერგიული და ანტიბაქტერიულია, ბამბის შემცველობით, მოქსოვილი თელასის ღრუბელთან და სინტეპონთან ერთად. სისქე 28–29 სმ.",
  },
  {
    slug: "eco-tobra",
    nameGe: "ეკო ტობრა",
    nameEn: "Eco Tobra",
    springs: "pocket",
    feel: "medium",
    thickness: "25",
    descEn:
      "Orthopedic pocket spring mattress, medium-firm: both sides are firm, each to a different degree. Hotel line: built for weight, standard 120 kg per person. Each side has a 2 cm felt layer (3000 g/m²) bonded to the springs; one side also has 4 cm of firm granular foam (density 60). The edges are 8 cm thick, 16 cm high foam (density 24), bonded to the springs. The cotton-blend fabric is anti-allergenic and anti-bacterial, quilted with foam and synthetic fiber. Velvet sides. Thickness: 25 cm.",
    descGe:
      "ორთოპედიული მატრასი შეფუთული ზამბარებით. საშუალოდ მყარი: ორივე მხარე მყარია, სხვადასხვა სიხისტით. სასტუმროს ხაზი: წონაზე გათვლილი, სტანდარტი 120 კგ ერთ ადამიანზე. ორივე მხარეს ზამბარებზე მიწებებულია 2 სმ ნაბადი (ქეჩა, 3000 გრ/მ²), ერთ მხარეს კი დამატებულია 4 სმ გრანულის მყარი ღრუბელი (სიმკვრივე 60). გვერდებზე 8 სმ სისქის და 16 სმ სიმაღლის ღრუბელია (სიმკვრივე 24), ზამბარებზე მიწებებული. ქსოვილი ანტიალერგიული და ანტიბაქტერიულია, ბამბის შემცველობით, მოქსოვილი თელასის ღრუბელთან და სინტეპონთან ერთად. გვერდები ხავერდისაა. სისქე 25 სმ.",
  },
  {
    slug: "elegance",
    nameGe: "ელეგანსი",
    nameEn: "Elegance",
    springs: "pocket",
    feel: "firm",
    thickness: "30",
    descEn:
      "Premium orthopedic pocket spring mattress, firm. On top is a separate comfort layer: 4 cm of granular foam (density 60) and 2 cm of soft foam (Turkish Soft, density 28). Each side of the springs has a 2 cm felt layer (3000 g/m²). The edges are 8 cm foam (density 24). The fabric (400 g/m²) is anti-allergenic and anti-bacterial, quilted with foam and synthetic fiber. Velvet sides. Thickness: 30 cm.",
    descGe:
      "პრემიუმ ორთოპედიული მატრასი შეფუთული ზამბარებით, მყარი. გამოყოფილ ლეიბში 4 სმ გრანულის ღრუბელი (სიმკვრივე 60) და 2 სმ რბილი ღრუბელია (თურქული სოფტი, სიმკვრივე 28). ზამბარების ორივე მხარეს 2 სმ ნაბადია (ქეჩა, 3000 გრ/მ²). გვერდებზე 8 სმ ღრუბელია (სიმკვრივე 24). ქსოვილი (400 გრ/მ²) ანტიალერგიული და ანტიბაქტერიულია, მოქსოვილი თელასის ღრუბელთან და სინტეპონთან ერთად. გვერდები ხავერდისაა. სისქე 30 სმ.",
  },
  {
    slug: "comfort",
    nameGe: "კომფორტი",
    nameEn: "Comfort",
    springs: "bonnell",
    feel: "mediumSoft",
    thickness: "20",
    descEn:
      "Semi-soft orthopedic Bonnell spring mattress. Each side has one felt layer (1000 g/m²) and 1 cm of foam (density 20). Synthetic fabric. Thickness: 20 cm.",
    descGe:
      "ნახევრად რბილი ორთოპედიული მატრასი ბონელის გადაბმული ზამბარებით. ორივე მხარეს თითო ფენა ნაბადი (ქეჩა, 1000 გრ/მ²) და 1 სმ ღრუბელია (სიმკვრივე 20). ქსოვილი სინთეტიკურია. სისქე 20 სმ.",
  },
  {
    slug: "memory-therapy-anatomic",
    nameGe: "მემორი თერაპია-ანატომიური",
    nameEn: "Memory Therapy Anatomic",
    springs: "pocket",
    feel: "soft",
    descEn:
      "Soft, anatomic pocket spring mattress. On top is a separate comfort layer: 10 cm of memory foam (density 50) that follows the shape of the body and supports the spine. Under it is a 2 cm felt layer (3000 g/m²). The edges are 8 cm foam (density 24). The cotton-blend fabric (450 g/m²) is quilted with foam and synthetic fiber.",
    descGe:
      "რბილი, ფაფუკი, ანატომიური მატრასი შეფუთული ზამბარებით. გამოყოფილ ლეიბში 10 სმ მემორი ღრუბელია (სიმკვრივე 50), რომელიც სხეულის ფორმას იღებს და ხერხემალს მხარს უჭერს. მის ქვეშ 2 სმ ნაბადია (ქეჩა, 3000 გრ/მ²). გვერდებზე 8 სმ ღრუბელია (სიმკვრივე 24). ქსოვილი (450 გრ/მ²) ბამბის შემცველობისაა, მოქსოვილი თელასის ღრუბელთან და სინტეპონთან ერთად.",
  },
  {
    slug: "planeta",
    nameGe: "პლანეტა",
    nameEn: "Planeta",
    springs: "bonnell",
    feel: "mediumSoft",
    thickness: "26",
    descEn:
      "Orthopedic Bonnell spring mattress, medium-soft. On top is a separate comfort layer: 4 cm of granular foam (density 60) and 2 cm of soft foam (Turkish Soft, density 28). There are two felt layers (1000 g/m²) above the springs and one below. The edges are 5.5 cm foam (density 18). The cotton-blend fabric is anti-allergenic and anti-bacterial, quilted with foam and synthetic fiber. Velvet sides. Thickness: 26 cm.",
    descGe:
      "ორთოპედიული მატრასი ბონელის გადაბმული ზამბარებით, საშუალოდ რბილი. გამოყოფილ ლეიბში 4 სმ გრანულის ღრუბელი (სიმკვრივე 60) და 2 სმ რბილი ღრუბელია (თურქული სოფტი, სიმკვრივე 28). ზამბარების ზემოთ ნაბდის (ქეჩა, 1000 გრ/მ²) 2 ფენაა, ქვემოთ 1 ფენა. გვერდებზე 5.5 სმ ღრუბელია (სიმკვრივე 18). ქსოვილი ანტიალერგიული და ანტიბაქტერიულია, ბამბის შემცველობით, მოქსოვილი თელასის ღრუბელთან და სინტეპონთან ერთად. გვერდები ხავერდისაა. სისქე 26 სმ.",
  },
  {
    slug: "prestige",
    nameGe: "პრესტიჟი",
    nameEn: "Prestige",
    springs: "bonnell",
    feel: "firm",
    thickness: "22",
    descEn:
      "Firm orthopedic Bonnell spring mattress. Each side has two felt layers (1000 g/m²), four in total, and 1.5 cm of foam (density 22). The edges are 5.5 cm foam (density 18). Synthetic fabric. Thickness: 22 cm.",
    descGe:
      "მყარი ორთოპედიული მატრასი ბონელის გადაბმული ზამბარებით. ორივე მხარეს ნაბდის (ქეჩა, 1000 გრ/მ²) 2 ფენაა, სულ 4 მკვრივი ფენა, და 1.5 სმ ღრუბელი (სიმკვრივე 22). გვერდებზე 5.5 სმ ღრუბელია (სიმკვრივე 18). ქსოვილი სინთეტიკურია. სისქე 22 სმ.",
  },
  {
    slug: "smarti",
    nameGe: "სმარტი",
    nameEn: "Smarti",
    springs: "pocket",
    feel: "medium",
    thickness: "22",
    descEn:
      "Orthopedic pocket spring mattress, medium-firm, the same on both sides. Hotel line: built for weight, standard 120 kg per person. Each side has a 2 cm felt layer (3000 g/m²) bonded to the springs and the edges: it holds the mattress together and supports the body. The edges are 8 cm thick, 16 cm high foam (density 24), bonded to the springs so the sides keep their shape. The cotton-blend, anti-allergenic fabric is quilted with 1.5 cm of foam. Thickness: 22 cm.",
    descGe:
      "ორთოპედიული მატრასი შეფუთული ზამბარებით. საშუალოდ მყარი, ორივე მხარე ერთნაირია. სასტუმროს ხაზი: წონაზე გათვლილი, სტანდარტი 120 კგ ერთ ადამიანზე. ორივე მხარეს ზამბარებსა და გვერდით ღრუბელზე მიწებებულია 2 სმ ნაბადი (ქეჩა, 3000 გრ/მ²): ის კრავს მატრასს და სხეულს მხარს უჭერს. გვერდებზე 8 სმ სისქის და 16 სმ სიმაღლის ღრუბელია (სიმკვრივე 24), ზამბარებზე მიწებებული, რომ გვერდებმა ფორმა შეინარჩუნოს. ქსოვილი ანტიალერგიულია, ბამბის შემცველობით, მოქსოვილი 1.5 სმ თელასის ღრუბელთან ერთად. სისქე 22 სმ.",
  },
  {
    slug: "softmore",
    nameGe: "სოფთმორის მატრასი",
    nameEn: "Softmore",
    descEn:
      "Our most popular model, on sale.",
    descGe:
      "ჩვენი ყველაზე პოპულარული მოდელი ფასდაკლებით.",
    onSale: true,
  },
  {
    slug: "ultra-bag",
    nameGe: "ულტრა ბეგ",
    nameEn: "Ultra Bag",
    springs: "pocket",
    feel: "medium",
    descEn:
      "Orthopedic pocket spring mattress, medium-firm. On top is a separate comfort layer: 4 cm of granular foam (density 60) and 2 cm of soft foam (density 28). Under it is a 2 cm felt layer (3000 g/m²). The edges are 8 cm foam (density 24). The fabric (450 g/m²) is anti-allergenic and anti-bacterial, quilted with foam and synthetic fiber. Velvet sides. Rolled and vacuum-packed for easy delivery.",
    descGe:
      "ორთოპედიული მატრასი შეფუთული ზამბარებით, საშუალოდ მყარი. გამოყოფილ ლეიბში 4 სმ გრანულის ღრუბელი (სიმკვრივე 60) და 2 სმ რბილი ღრუბელია (სიმკვრივე 28). მის ქვეშ 2 სმ ნაბადია (ქეჩა, 3000 გრ/მ²). გვერდებზე 8 სმ ღრუბელია (სიმკვრივე 24). ქსოვილი (450 გრ/მ²) ანტიალერგიული და ანტიბაქტერიულია, მოქსოვილი თელასის ღრუბელთან და სინტეპონთან ერთად. გვერდები ხავერდისაა. დახვეული და ვაკუუმირებულია, მარტივი მიწოდებისთვის.",
  },
  {
    slug: "focus",
    nameGe: "ფოკუსი",
    nameEn: "Focus",
    springs: "bonnell",
    feel: "medium",
    descEn:
      "Medium-firm orthopedic Bonnell spring mattress.",
    descGe:
      "საშუალოდ მყარი ორთოპედიული მატრასი ბონელის გადაბმული ზამბარებით.",
  },
  {
    slug: "bravo",
    nameGe: "ბრავო",
    nameEn: "Bravo",
    springs: "bonnell",
    thickness: "17",
    descEn:
      "Entry-level Bonnell spring mattress. Each side has a felt layer (1000 g/m²). Simple fabric with a thin 0.5 mm foam lining. Thickness: 17 cm.",
    descGe:
      "საწყისი დონის მატრასი ბონელის გადაბმული ზამბარებით. ორივე მხარეს ნაბადია (ქეჩა, 1000 გრ/მ²). ქსოვილი უბრალოა, თხელ 0.5 მმ ღრუბელთან ერთად. სისქე 17 სმ.",
  },
]

// Every picture is a 4:3 WebP on the brand off-white (#F8F6F2). The -float ones are AI-made studio views with the real
// label put back on; the photo each was made from is in realPhotoMap.
const imageMap: Record<string, string> = {
  "bio-memory-orthopedic": "/products/bio-memory-orthopedic-float.webp",
  "eco-tobra": "/products/eco-tobra-float.webp",
  elegance: "/products/elegance-float.webp",
  "memory-therapy-anatomic": "/products/memory-therapy-anatomic-float.webp",
  planeta: "/products/planeta-float.webp",
  prestige: "/products/prestige-float.webp",
  "ultra-bag": "/products/ultra-bag-float.webp",
  focus: "/products/focus-float.webp",
  // no real photo yet: see genericPhotos
  "bio-eco": "/products/bio-mattress.webp",
  comfort: "/products/soft-mattress.webp",
  smarti: "/products/classic-mattress.webp",
  softmore: "/products/soft-mattress.webp",
  bravo: "/products/soft-mattress.webp",
}

// Stand-in pictures, labelled as such on the site. Remove a slug once its real photo is in imageMap.
const genericPhotos = ["bio-eco", "comfort", "smarti", "softmore", "bravo"]

// The real photo, shown under the floating picture so customers also see the actual mattress.
const realPhotoMap: Record<string, string> = {
  "bio-memory-orthopedic": "/products/bio-memory-orthopedic.webp",
  "eco-tobra": "/products/eco-tobra.webp",
  elegance: "/products/elegance.webp",
  "memory-therapy-anatomic": "/products/memory-therapy-anatomic.webp",
  planeta: "/products/planeta.webp",
  prestige: "/products/prestige.webp",
  "ultra-bag": "/products/ultra-bag.webp",
  focus: "/products/focus.webp",
}

export const products: Product[] = rawProducts
  .map((p) => ({
    ...p,
    image: imageMap[p.slug] ?? "/products/classic-mattress.webp",
    realPhoto: realPhotoMap[p.slug],
    genericPhoto: genericPhotos.includes(p.slug),
  }))
  // mattresses with a real photo come first
  .sort((a, b) => Number(a.genericPhoto) - Number(b.genericPhoto))

export const WHATSAPP_URL = "https://wa.me/995555591306"
// Opens a chat with the message already written.
export const whatsappFor = (message: string) => `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`
export const PHONE = "+995 555 59 13 06"
export const PHONE_TEL = "tel:+995555591306"
export const MAP_URL = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("ტარიელ ფუტკარაძის 2, თბილისი")
