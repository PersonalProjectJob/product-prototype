const ASSET_ROOT = '/stock-assets/navbar/';

// Manufacturer press images and studio catalog images, sized for the mega menu.
const COLLECTION_IMAGES = {
  IWC: {
    "Pilot's Watches": 'iwc-pilots-watches', // https://press.iwc.com/the-little-princes-anniversary-edition-pilots-watches-en/
    Portofino: 'iwc-portofino', // https://press.iwc.com/iwc-schaffhausen-launches-new-portofino-automatic-37-collection-with-iwc-manufactured-32000-calibres-and-sapphire-glass-backs/
    Ingenieur: 'iwc-ingenieur', // https://press.iwc.com/iwc-schaffhausen-revisits-gerald-gentas-iconic-design-with-the-new-ingenieur-automatic-40-en/
    Aquatimer: 'iwc-aquatimer', // https://press.iwc.com/iwc-launches-aquatimer-special-edition-as-a-tribute-to-a-deep-sea-icon/
    Portugieser: 'iwc-portugieser' // https://press.iwc.com/iwc-presents-two-iconic-portugieser-models-with-contrasting-white-and-blue-dials-en/
  },
  'Patek Philippe': {
    Nautilus: 'patek-philippe-nautilus' // https://www.hautehorlogerie.org/zh/watches-and-culture/watchmaking-scene/watches-and-novelties/nautilus-reference-5811-1g-001
  },
  'Audemars Piguet': {
    'Royal Oak': 'audemars-piguet-royal-oak', // https://www.kamine.co.jp/item/41009/
    'Royal Oak Offshore': 'audemars-piguet-royal-oak-offshore' // https://www.audemarspiguet.com/us/en/collections/royal-oak-offshore-collection
  },
  Tudor: {
    'Black Bay': 'tudor-black-bay' // https://www.tudorwatch.com/en/pressroom/products/black-bay
  }
};

const BRAND_IMAGES = {
  Chanel: 'chanel-j12', // https://chpremier.com/products/chanel-j12-black-h5697
  Cartier: 'cartier-santos', // https://boutiquedosrelogios.pt/en/santos-cartier-wssa0018
  Breitling: 'breitling-navitimer', // https://www.breitling.com/mg-en/collections/navitimer/
  'TAG Heuer': 'tag-heuer-carrera', // https://www.tagheuer.com/de/de/zeitmesser/kollektionen/tag-heuer-carrera/39-mm-th20-00/CBS2210.FC6534.html
  Rado: 'rado-captain-cook', // https://www.thehourglass.com/product/rado/captain-cook/r32505318
  Casio: 'casio-g-shock' // https://www.casio.com/nl/watches/gshock/product.DW-5600UE-1/
};

export function getMegaMenuStock(brand, collection) {
  const image = collection ? COLLECTION_IMAGES[brand]?.[collection] : BRAND_IMAGES[brand];
  return image ? `${ASSET_ROOT}${image}.webp` : undefined;
}
