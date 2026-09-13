export const productLogoBySlug: Record<string, string> = {
  "restyar": "/assets/product-logos/restyar.png",
  "primesys": "/assets/product-logos/primesys.png",
  "linkresan": "/assets/product-logos/linkresan.svg",
  "farsio": "/assets/product-logos/farsio.png",
  "fahmio": "/assets/product-logos/fahmio.ico",
  "zobdino": "/assets/product-logos/zobdino.svg",
  "idehjo": "/assets/product-logos/idehjo.svg",
  "tasvia": "/assets/product-logos/tasvia.ico",
  "vayran": "/assets/product-logos/vayran.svg",
  "darmic": "/assets/product-logos/darmic.svg",
  "filmtrack": "/assets/product-logos/filmtrack.svg",
};

export function getProductLogo(slug: string) {
  return productLogoBySlug[slug];
}
