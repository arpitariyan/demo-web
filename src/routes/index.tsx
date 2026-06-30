import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bell, Smartphone, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Section } from "@/components/site/section";
import { ProductCard } from "@/components/commerce/product-card";
import { Countdown } from "@/components/commerce/countdown";
import {
  banners,
  brands,
  categories,
  products,
  productsByTag,
  reviews,
} from "@/data/catalog";
import { productGradient, productMeshSVG } from "@/lib/product-image";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AXON — Premium Multi-Vendor Marketplace" },
      {
        name: "description",
        content:
          "Curated tech, design, and craft from the world's most disciplined brands. Free expedited shipping over $99.",
      },
      { property: "og:title", content: "AXON — The Premium Marketplace" },
      {
        property: "og:description",
        content: "Shop computing, audio, wearables, cameras, peripherals, and more — all in one curated marketplace.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const trending = productsByTag("trending").slice(0, 4);
  const flashSale = productsByTag("flash-sale").slice(0, 4);
  const newArrivals = productsByTag("new").slice(0, 4);
  const topRated = productsByTag("top-rated").slice(0, 4);
  const recommended = products.slice(0, 5);
  const heroBanner = banners[0];

  return (
    <div className="animate-entrance">
      {/* BENTO HERO */}
      <Section className="!py-6 md:!py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 md:grid-rows-2 gap-3 md:gap-4 md:h-[560px]">
          <Link
            to={heroBanner.href}
            className="col-span-2 row-span-2 relative group overflow-hidden rounded-3xl"
            style={{ background: productGradient(heroBanner.hue) }}
          >
            <img
              src={heroBanner.image ?? productMeshSVG(heroBanner.hue, heroBanner.title)}
              alt={heroBanner.title}
              className="absolute inset-0 size-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
            <div className="relative h-full min-h-[320px] md:min-h-0 flex flex-col justify-end p-6 md:p-10 text-white z-10">
              <span className="font-mono-tight text-[10px] uppercase tracking-widest mb-2 opacity-80">
                {heroBanner.kicker}
              </span>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-2 max-w-md">{heroBanner.title}</h2>
              <p className="text-sm md:text-base opacity-80 mb-5 max-w-sm">{heroBanner.subtitle}</p>
              <span className="inline-flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full text-sm font-bold w-fit group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                {heroBanner.cta} <ArrowRight className="size-4" />
              </span>
            </div>
          </Link>

          <Link
            to={banners[1].href}
            className="col-span-2 relative group overflow-hidden rounded-3xl"
            style={{ background: productGradient(banners[1].hue) }}
          >
            <img
              src={banners[1].image ?? productMeshSVG(banners[1].hue, banners[1].title)}
              alt={banners[1].title}
              className="absolute inset-0 size-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-linear-to-r from-black/50 to-transparent" />
            <div className="relative h-full min-h-[220px] md:min-h-0 p-6 md:p-8 flex flex-col justify-center text-white z-10">
              <p className="font-mono-tight text-[10px] uppercase tracking-widest opacity-70 mb-1">{banners[1].kicker}</p>
              <h3 className="text-2xl md:text-3xl font-bold">{banners[1].title}</h3>
              <p className="text-sm opacity-80 mt-1">{banners[1].subtitle}</p>
            </div>
          </Link>

          <Link
            to={banners[2].href}
            className="relative group overflow-hidden rounded-3xl bg-primary text-primary-foreground p-6 flex flex-col justify-between aspect-square md:aspect-auto"
          >
            <div className="font-mono-tight text-3xl font-bold italic">{banners[2].kicker}</div>
            <div>
              <p className="text-sm font-bold">{banners[2].title}</p>
              <p className="text-[10px] opacity-70">{banners[2].subtitle}</p>
            </div>
            <ArrowRight className="absolute top-5 right-5 size-5 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
          </Link>

          <Link
            to={banners[3].href}
            className="relative group overflow-hidden rounded-3xl bg-foreground text-background p-6 flex flex-col justify-between aspect-square md:aspect-auto"
          >
            <Sparkles className="size-5 text-accent" />
            <div>
              <p className="text-sm font-bold">{banners[3].title}</p>
              <p className="text-[10px] opacity-70">{banners[3].subtitle}</p>
            </div>
            <ArrowRight className="absolute top-5 right-5 size-5 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
          </Link>
        </div>
      </Section>

      {/* FEATURED CATEGORIES */}
      <Section
        eyebrow="Browse"
        title="Shop by category"
        action={
          <Link to="/categories" className="text-sm font-bold border-b-2 border-primary pb-0.5">
            View all
          </Link>
        }
      >
        <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-3">
          {categories.map((c, i) => (
            <Link
              key={c.slug}
              to="/category/$slug"
              params={{ slug: c.slug }}
              className="group flex flex-col items-center text-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="aspect-square w-full rounded-2xl overflow-hidden mb-2 group-hover:scale-105 transition-transform relative"
                style={{ background: productGradient(c.hue) }}
              >
                {c.image && (
                  <img
                    src={c.image}
                    alt={c.name}
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover"
                  />
                )}
              </motion.div>
              <p className="text-[11px] md:text-xs font-medium leading-tight">{c.name}</p>
              <p className="text-[9px] text-muted-foreground font-mono-tight">{c.productCount}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* TRENDING */}
      <Section
        eyebrow="Live now"
        title="Trending Hardware"
        action={
          <Link to="/category/computing" className="text-sm font-bold border-b-2 border-primary pb-0.5">
            View catalog
          </Link>
        }
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {trending.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </Section>

      {/* FLASH SALE */}
      <Section className="!pt-6">
        <div className="rounded-3xl bg-foreground text-background p-6 md:p-10">
          <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
            <div>
              <p className="text-[10px] font-mono-tight uppercase tracking-widest text-accent mb-2">
                Flash sale ends in
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">40% off technical gear</h2>
              <Countdown hours={8} />
            </div>
            <Link
              to="/flash-sale"
              className="bg-accent text-accent-foreground px-5 py-2.5 rounded-full text-sm font-bold inline-flex items-center gap-2"
            >
              Shop all <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {flashSale.map((p, i) => (
              <div key={p.slug} className="bg-background text-foreground rounded-2xl p-3">
                <ProductCard product={p} index={i} />
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* BRANDS */}
      <Section
        eyebrow="Curated"
        title="Featured brands"
        action={
          <Link to="/brands" className="text-sm font-bold border-b-2 border-primary pb-0.5">
            All brands
          </Link>
        }
      >
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {brands.slice(0, 6).map((b, i) => (
            <Link
              key={b.slug}
              to="/brand/$slug"
              params={{ slug: b.slug }}
              className="group rounded-2xl bg-secondary aspect-[3/2] flex flex-col items-center justify-center text-center p-4 hover:bg-foreground hover:text-background transition-colors"
            >
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                className="font-bold tracking-tight text-base md:text-lg"
              >
                {b.name}
              </motion.span>
              <span className="text-[10px] font-mono-tight uppercase tracking-widest opacity-60 mt-1">
                {b.productCount} items
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* NEW ARRIVALS */}
      <Section eyebrow="Just landed" title="New arrivals">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {newArrivals.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </Section>

      {/* TOP RATED */}
      <Section eyebrow="By the numbers" title="Top rated this season">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {topRated.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </Section>

      {/* REVIEWS */}
      <Section eyebrow="From our community" title="What customers are saying">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {reviews.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-border p-5 bg-card"
            >
              <div className="flex text-accent mb-3 text-sm">{"★★★★★".slice(0, r.rating)}</div>
              <h4 className="font-bold mb-2">{r.title}</h4>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{r.body}</p>
              <div className="flex justify-between items-center text-[10px] font-mono-tight uppercase tracking-widest text-muted-foreground">
                <span>{r.author}</span>
                <span>{r.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* RECOMMENDED */}
      <Section eyebrow="Just for you" title="Recommended">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
          {recommended.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </Section>

      {/* NEWSLETTER + APP */}
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-3xl bg-secondary p-8 md:p-10">
            <Bell className="size-6 text-primary mb-4" />
            <h3 className="text-2xl font-bold tracking-tight mb-2">Be first to know</h3>
            <p className="text-sm text-muted-foreground mb-6 max-w-sm">
              Get early access to drops, member-only sales, and the AXON edit — straight to your inbox.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-2 max-w-md"
            >
              <input
                type="email"
                placeholder="you@email.com"
                className="flex-1 rounded-full bg-background border border-border px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <button
                type="submit"
                className="rounded-full bg-foreground text-background px-6 py-3 text-sm font-bold hover:scale-[1.02] transition-transform"
              >
                Subscribe
              </button>
            </form>
          </div>
          <div className="rounded-3xl bg-foreground text-background p-8 md:p-10 relative overflow-hidden">
            <Smartphone className="size-6 text-accent mb-4" />
            <h3 className="text-2xl font-bold tracking-tight mb-2">AXON on mobile</h3>
            <p className="text-sm opacity-70 mb-6 max-w-sm">
              Track orders, scan to compare, and unlock app-only deals. Available on iOS & Android.
            </p>
            <div className="flex gap-2">
              <button className="rounded-full bg-background text-foreground px-5 py-3 text-sm font-bold">
                App Store
              </button>
              <button className="rounded-full border border-white/20 px-5 py-3 text-sm font-bold">Google Play</button>
            </div>
            <div
              className="absolute -bottom-20 -right-20 size-64 rounded-full opacity-30"
              style={{ background: productGradient(220, { dark: true }) }}
            />
          </div>
        </div>
      </Section>
    </div>
  );
}
