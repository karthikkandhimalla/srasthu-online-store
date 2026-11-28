import hero from "@/assets/food/hero.jpg.asset.json";
import story from "@/assets/food/story.jpg.asset.json";
import catSweets from "@/assets/food/cat_sweets.jpg.asset.json";
import catHome from "@/assets/food/cat_homefood.jpg.asset.json";
import catNamkeen from "@/assets/food/cat_namkeen.jpg.asset.json";
import catPickles from "@/assets/food/cat_pickles.jpg.asset.json";
import catPodi from "@/assets/food/cat_podi.jpg.asset.json";
import catBengali from "@/assets/food/cat_bengali.jpg.asset.json";
import catPremium from "@/assets/food/cat_premium.jpg.asset.json";
import catBulk from "@/assets/food/cat_bulk.jpg.asset.json";
import pAriselu from "@/assets/food/p_ariselu.jpg.asset.json";
import pKaju from "@/assets/food/p_kajukatli.jpg.asset.json";
import pGavvalu from "@/assets/food/p_gavvalu.jpg.asset.json";
import pBoondi from "@/assets/food/p_boondi.jpg.asset.json";
import pKarivepaku from "@/assets/food/p_karivepaku.jpg.asset.json";
import pMamidi from "@/assets/food/p_mamidi.jpg.asset.json";
import type { CategoryId } from "./menu";

export const img = {
  hero: hero.url,
  story: story.url,
  ariselu: pAriselu.url,
  kaju: pKaju.url,
  gavvalu: pGavvalu.url,
  boondi: pBoondi.url,
  karivepaku: pKarivepaku.url,
  mamidi: pMamidi.url,
};

export const categoryImage: Record<CategoryId, string> = {
  sweets: catSweets.url,
  "home-food": catHome.url,
  namkeen: catNamkeen.url,
  pickles: catPickles.url,
  podi: catPodi.url,
  bengali: catBengali.url,
  premium: catPremium.url,
  bulk: catBulk.url,
};
