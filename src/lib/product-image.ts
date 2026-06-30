// Procedural product imagery: deterministic gradient + glyph based on a hue and seed.
// Used as a placeholder that still feels designed and consistent across the demo.

export function productGradient(hue: number, opts?: { dark?: boolean }) {
  const h = ((hue % 360) + 360) % 360;
  const h2 = (h + 28) % 360;
  if (opts?.dark) {
    return `radial-gradient(120% 80% at 20% 10%, hsl(${h} 35% 28%) 0%, hsl(${h2} 40% 14%) 60%, hsl(${h} 30% 8%) 100%)`;
  }
  return `radial-gradient(120% 80% at 20% 10%, hsl(${h} 35% 92%) 0%, hsl(${h2} 45% 78%) 55%, hsl(${h} 30% 55%) 100%)`;
}

export function productMeshSVG(hue: number, label: string) {
  const h = ((hue % 360) + 360) % 360;
  const h2 = (h + 40) % 360;
  const h3 = (h + 200) % 360;
  return `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 600'>
  <defs>
    <radialGradient id='g1' cx='30%' cy='25%' r='80%'>
      <stop offset='0%' stop-color='hsl(${h} 50% 88%)'/>
      <stop offset='60%' stop-color='hsl(${h2} 45% 70%)'/>
      <stop offset='100%' stop-color='hsl(${h3} 30% 35%)'/>
    </radialGradient>
  </defs>
  <rect width='600' height='600' fill='url(#g1)'/>
  <circle cx='420' cy='180' r='180' fill='hsl(${h2} 70% 92% / 0.25)'/>
  <circle cx='150' cy='480' r='220' fill='hsl(${h3} 40% 20% / 0.18)'/>
  <text x='40' y='560' font-family='ui-monospace, monospace' font-size='14' fill='hsl(${h} 20% 18% / 0.65)' letter-spacing='2'>${label.toUpperCase().slice(0, 28)}</text>
</svg>
`)}`;
}

import type { Product } from "@/data/types";

export function productGallery(product: Product): string[] {
  const real = product.images?.filter(Boolean) ?? [];
  if (real.length >= 4) return real.slice(0, 5);
  const proceduralHues = [product.hue, (product.hue + 30) % 360, (product.hue + 60) % 360, (product.hue + 90) % 360, (product.hue + 180) % 360];
  const fillers = proceduralHues.map((h) => productMeshSVG(h, product.name));
  return [...real, ...fillers].slice(0, 5);
}

export function productPrimaryImage(product: Product): string {
  if (product.image) return product.image;
  if (product.images?.[0]) return product.images[0];
  return productMeshSVG(product.hue, product.name);
}
