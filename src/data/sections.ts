export interface SectionIcon {
  label: string;
  subLabel?: string;
  iconName: string;
  link?: string;
}

export interface SectionItem {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  bgImage: string;
  bgVideo?: string; // High-quality looping corporate background video
  hasScrollIndicator?: boolean;
  icons?: SectionIcon[];
  aboutButtons?: string[];
  hasBusinessHomeButton?: boolean;
  rightSideKoreanText?: string;
  bottomStatusText?: string;
  isBusinessPage?: boolean;
  rightPanelText?: string;
  rightPanelLink?: string;
  sidebarMenu?: { label: string; bgImage: string; }[];
}

export const SECTIONS_DATA: SectionItem[] = [
  {
    id: "lotte",
    label: "LOTTE",
    title: "Change Today,\nCreate Tomorrow",
    subtitle: "LOTTE",
    bgImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920&auto=format&fit=crop",
    bgVideo: "/videos/251215082958122.mp4",
    hasScrollIndicator: true,
    icons: [
      { label: "CSV", iconName: "csv-heart", link: "/#csv" },
      { label: "Business", iconName: "business-globe", link: "/#business" },
      { label: "About LOTTE", iconName: "about-map", link: "/#about" }
    ]
  },
  {
    id: "csv",
    label: "CSV",
    title: "CSV",
    subtitle: "We have been building social infrastructure and practicing various sharing activities to create a world of abundance across the lifecycle.",
    bgImage: "/images/csv.gif",
    hasScrollIndicator: true,
    icons: [
      { label: "Infants ·", subLabel: "Toddlers", iconName: "csv-infants", link: "/csv" },
      { label: "Children ·", subLabel: "Adolescents", iconName: "csv-children" },
      { label: "Youth", iconName: "csv-youth" },
      { label: "A middle", subLabel: "aged man", iconName: "csv-adults" },
      { label: "Etc.", iconName: "csv-etc" }
    ]
  },
  {
    id: "business",
    label: "BUSINESS",
    title: "BUSINESS",
    subtitle: "LOTTE aims to bring prosperity to the entire world and extend its influence beyond Asia to become one of the region's top 10 companies.",
    bgImage: "/images/business.gif",
    hasScrollIndicator: true,
    hasBusinessHomeButton: true,
    icons: [
      { label: "Food", iconName: "biz-food" },
      { label: "Retail", iconName: "biz-retail" },
      { label: "Chemical/Construction", subLabel: "/Manufacturing", iconName: "biz-chemical" },
      { label: "Tourism/Service", subLabel: "/Finance", iconName: "biz-tourism" }
    ]
  },
  {
    id: "about",
    label: "ABOUT LOTTE",
    title: "About LOTTE",
    subtitle: "A global group creating a better life for all.\nLOTTE endeavors to realize this ambitious dream.",
    bgImage: "https://images.unsplash.com/photo-1535747790212-30c585ab4867?q=80&w=1920&auto=format&fit=crop",
    hasScrollIndicator: true,
    aboutButtons: ["Mission", "Vision", "Core Value", "Corporate Culture"]
  },
  {
    id: "esg",
    label: "ESG",
    title: "ESG",
    subtitle: "With sound growth and increased corporate value,\nIt contributes to the rich life of mankind.",
    bgImage: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=1920&auto=format&fit=crop",
    hasScrollIndicator: true,
    icons: [
      { label: "Lotte ESG", iconName: "esg-leaf" },
      { label: "Sustainability Report", iconName: "esg-report" },
      { label: "ESG evaluation", iconName: "esg-eval" },
      { label: "ESG News", iconName: "esg-news" }
    ]
  }
];

export const BUSINESS_SECTIONS_DATA: SectionItem[] = [
  {
    id: "food",
    label: "Food",
    title: "Food",
    subtitle: "Since it first entered the food industry in 1967 with the foundation of LOTTE Wellfood, LOTTE has grown to become the top food business group leader for a diverse range of food markets, such as confectionery, beverages, liquor, food ingredients, and processed foods, and even dining businesses. LOTTE's food business will further solidify the market competitiveness of its existing business fields, while it also continues to develop new businesses and reinforce its overseas operations, with an eye to becoming the most-loved food company, not just in Asia, but in the world.",
    bgImage: "/images/food1.gif",
    hasScrollIndicator: true,
    isBusinessPage: true,
    rightPanelText: "Food",
    rightPanelLink: "/#business",
    icons: [{ label: "", iconName: "biz-food" }],
    sidebarMenu: [
      { label: "LOTTE WELLFOOD", bgImage: "https://images.unsplash.com/photo-1574095454645-0d3311823eb2?q=80&w=1920&auto=format&fit=crop" },
      { label: "LOTTE Chilsung Beverage", bgImage: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?q=80&w=1920&auto=format&fit=crop" },
      { label: "LOTTE Liquor", bgImage: "https://images.unsplash.com/photo-1627443916962-42171501c518?q=80&w=1920&auto=format&fit=crop" },
      { label: "LOTTE-Nestlé", bgImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1920&auto=format&fit=crop" },
      { label: "LOTTE ASAHI LIQUOR", bgImage: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1920&auto=format&fit=crop" },
      { label: "LOTTEPeopleNetworks", bgImage: "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1920&auto=format&fit=crop" }
    ]
  },
  {
    id: "retail",
    label: "Retail",
    title: "Retail",
    subtitle: "LOTTE has been leading Korea's distribution industry with differentiated products and innovative logistics systems since the 1970s. LOTTE's distribution sector will continue to push forward as an excellent global distribution company that represents Asia based on a foundation of firm growth. This will be achieved by expanding its mobile industry, which is currently growing, and introducing innovative distribution channels and various store formats.",
    bgImage: "/images/retail.gif",
    hasScrollIndicator: true,
    isBusinessPage: true,
    rightPanelText: "Retail",
    rightPanelLink: "/#business",
    icons: [{ label: "", iconName: "biz-retail" }],
    sidebarMenu: [
      { label: "LOTTE Department Store", bgImage: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=1920&auto=format&fit=crop" },
      { label: "LOTTE Mart", bgImage: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?q=80&w=1920&auto=format&fit=crop" },
      { label: "LOTTE Super", bgImage: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1920&auto=format&fit=crop" },
      { label: "Korea Seven", bgImage: "https://images.unsplash.com/photo-1555529733-0e67056058e1?q=80&w=1920&auto=format&fit=crop" },
      { label: "LOTTE Hi-Mart", bgImage: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=1920&auto=format&fit=crop" },
      { label: "LOTTE Home Shopping", bgImage: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1920&auto=format&fit=crop" },
      { label: "LOTTE e-commerce", bgImage: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1920&auto=format&fit=crop" },
      { label: "LOTTE Members", bgImage: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1920&auto=format&fit=crop" },
      { label: "LOTTE CULTUREWORKS", bgImage: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1920&auto=format&fit=crop" },
      { label: "FRL Korea", bgImage: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1920&auto=format&fit=crop" },
      { label: "Lotte GFR", bgImage: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1920&auto=format&fit=crop" },
      { label: "Korea STL", bgImage: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1920&auto=format&fit=crop" }
    ]
  },
  {
    id: "chemical",
    label: "Chemical/Construction/Manufacturing",
    title: "Chemical/Construction/Manufacturing",
    subtitle: "LOTTE Chemical has been contributing to the development of the domestic chemical industry with new technologies, quality innovation, and enhanced productivity since its entrance into the field in the 1970s. It is now moving forward to become a global chemical firm. LOTTE E&C is recognized all over the world for showcasing its outstanding capabilities, experience, and expertise that it has accumulated over the years. LOTTE has also secured competitiveness in manufacturing by producing high-quality industrial goods and consumer goods through its affiliates that possess core technologies in specialized fields.",
    bgImage: "/images/chemical.gif",
    hasScrollIndicator: true,
    isBusinessPage: true,
    rightPanelText: "Chemical/Construction\n/Manufacturing",
    rightPanelLink: "/#business",
    icons: [{ label: "", iconName: "biz-chemical" }],
    sidebarMenu: [
      { label: "LOTTE Chemical", bgImage: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?q=80&w=1920&auto=format&fit=crop" },
      { label: "LOTTE INEOS Chemical", bgImage: "https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?q=80&w=1920&auto=format&fit=crop" },
      { label: "CANON KOREA INC.", bgImage: "https://images.unsplash.com/photo-1516961642265-531546e84af2?q=80&w=1920&auto=format&fit=crop" },
      { label: "KP ChemTech", bgImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1920&auto=format&fit=crop" },
      { label: "Korea FUJIFILM", bgImage: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=1920&auto=format&fit=crop" },
      { label: "LOTTE Energymaterials", bgImage: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1920&auto=format&fit=crop" },
      { label: "LOTTE MCC", bgImage: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=1920&auto=format&fit=crop" },
      { label: "LOTTE E&C", bgImage: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1920&auto=format&fit=crop" },
      { label: "LOTTE CM Business Division", bgImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1920&auto=format&fit=crop" },
      { label: "LOTTE Biologics", bgImage: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=1920&auto=format&fit=crop" },
      { label: "LOTTE Aluminum", bgImage: "https://images.unsplash.com/photo-1611077544837-77443834a3eb?q=80&w=1920&auto=format&fit=crop" },
      { label: "LOTTE Fine Chemical", bgImage: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=1920&auto=format&fit=crop" }
    ]
  },
  {
    id: "tourism",
    label: "Tourism/Service/Finance",
    title: "Tourism/Service/Finance",
    subtitle: "LOTTE excels at the forefront of the Korean tourism and service industries. Its world-class facilities and services provide pleasant and enjoyable experiences for customers. LOTTE's Tourism and Service Divisions are working together for global dominance based on their extensive infrastructure and network, advanced technologies, and experienced human resources. LOTTE's Finance Division has become a trustworthy arm that specializes in finance, providing various financial services, including credit financing, payment and billing services.",
    bgImage: "/images/tourism.gif",
    hasScrollIndicator: true,
    isBusinessPage: true,
    rightPanelText: "Tourism/Finance/Service",
    rightPanelLink: "/#business",
    icons: [{ label: "", iconName: "biz-tourism" }]
  }
];
