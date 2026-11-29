// Product names and categories copied exactly from the official Sri Rasthu menus.
export type CategoryId =
  | "sweets" | "home-food" | "namkeen" | "pickles" | "podi"
  | "bengali" | "premium" | "bulk";

export type Category = { id: CategoryId; name: string; short: string; bulkOnly?: boolean; items: string[] };

export const categories: Category[] = [
  { id: "sweets", name: "Traditional Sweets", short: "Sweets", items: ["Kalakand","Ajmeer Kalakand","Malai Burfi","Badam Burfi","Cova Peda","Mothichur Laddu","Laddu","Sana Boondhi Laddu","Badusha","Mysorepak","Milk Mysorepak","Kajukathli","Kaju Pista Roll","Kaju Pakam","Putharekulu (Bellam)","Putharekulu (Sugar)","Dryfruit Laddu","Ragi Laddu","Sununda","Millets Laddu","Palli Laddu","Nuvulu Laddu"] },
  { id: "home-food", name: "Home Food", short: "Home Food", items: ["Sakinalu","Karam Sakinalu","Chekodilu","Chinna Chekodilu","Star Murukulu","Biyyam Pindi Murukulu","Senagapindi Murukulu","Minapa Pappu Murukulu","Palli Garelu (Karappodi)","Palli Garelu (Pachi Mirchi Karam)","Ariselu","Nuvvula Ariselu","Garijelu (Kobbari Chakkara)","Garijelu (Nuvvula Bellam)","Kova Garijelu","Bellam Gavvalu","Karam Gavvalu","Karam Poosa","Rose Cakes / Cookies"] },
  { id: "namkeen", name: "Namkeen Items", short: "Namkeen", items: ["Boondi","Kaara Mixture","Masala Palli","Green Batani","Kabuli Senaga","Masala Bobbarlu","Kaju Kara","Special Dalmoot","Makka Atukulu Chudwa","Nuts Kara","Aloo Chips","Barik Sev","Gati Papad","Palli Pakodi","Navaratan Kara"] },
  { id: "pickles", name: "Pickles", short: "Pickles", items: ["Mamidi Kaya Pickle","Chintakaya Pickle","Nimmakaya Pickle","Gongura Pickle","Tomato Pickle","Budankaya Pickle","Kakara Kaya Pickle","Usiri Kaya Pickle","Chicken Pickle","Chicken Boneless Pickle","Chicken Tokku","Mutton Pickle","Mutton Boneless Pickle","Chepa Pickle","Royyala Pickle","Mango Nuvula Pickle","Avva Mango Pickle","Cauliflower Pickle","Vankaya Pickle"] },
  { id: "podi", name: "Podi Items", short: "Podi", items: ["Putnala Karam","Pesara Karam","Munagaku Karam","Karivepaku Karam","Chennangi Karam","Vellulli Karam","Kothimeera Karam","Idli Karam","Nuvvula Karam","Palli Karam","Pudina Karam","Kandi Karam","Kobbari Karam"] },
  { id: "bengali", name: "Bengali Sweets", short: "Bengali", bulkOnly: true, items: ["Rasmalai","Rasgulla","Raj Bog","Chumchum","Dry Fruit Cream Roll","Bengali Cream Chop","Malai Chena / Chena Piece","Malai Chumchum","Cream Roll","Malai Sandwich"] },
  { id: "premium", name: "Premium Bengali Sweets", short: "Premium", bulkOnly: true, items: ["Mango Matki","Blueberry Panacota","Banana Bonanza","Orange Alaska","Angoor Malai","Apricot Rabdi","Sitaphal Chum Chum","Litchi Matki","Nutella Litchi Matki","Pomegranate Blush","Cofee Nut Velvet","Hazel Bliss","Litchi Chum Chum","Golden Malt","Berry Bloom","Chiku Tikiya"] },
  { id: "bulk", name: "Bulk Order Menu", short: "Bulk Orders", bulkOnly: true, items: ["Junnu","Flavoured Junnu","Mango Junnu","Butterscotch Junnu","Black Current Junnu","Strawberry Junnu","Blueberry Junnu","Banana Junnu","Pinepapple Junnu","Coconut Junnu in Coconut Shell"] },
];

// Prices here are the only prices on the menu.
export const liveCounter = [
  { name: "Sarvapindi", price: "₹40 each" },
  { name: "Cova Bakshalu", price: "₹30 piece" },
  { name: "Bakshalu", price: "₹20 piece" },
  { name: "Sorakaya Garelu", price: "₹50 plate" },
  { name: "Chutney", price: "Extra ₹10" },
];

export const contact = {
  phones: ["8179503423", "9063372777"],
  whatsapp: "918179503423",
  city: "Warangal",
};
