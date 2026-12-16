export function getProductVariants(product) {
  const first = product.variant1Name || 'Swiss Movement';
  const second = product.variant2Name || 'VS / Clean 1:1 Super Clone';
  return [
    {
      name: first,
      price: Number(product.variant1Price || product.priceUSD || 700),
      label: first,
      desc: first === 'Swiss Movement' ? 'High-precision Swiss ETA / 2824 sweep calibre clone' : '',
    },
    {
      name: second,
      price: Number(product.variant2Price || 1199),
      label: second === 'VS / Clean 1:1 Super Clone' ? 'Clean 1:1 Super Clone' : second,
      desc: second.includes('Clean 1:1') ? 'Flawless 1:1 Dandong Super Clone Movement with 4K QC video' : '',
    },
  ];
}
