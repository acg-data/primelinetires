import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import {
  brands,
  products,
  blogLinks,
  getRelatedProducts,
  getOtherBrands,
  getBrandForProduct,
  type ProductLink,
  type BrandLink,
} from "@shared/internal-links";

interface RelatedLinksProps {
  currentProductSlug?: string;
  currentBrandSlug?: string;
  currentBlogSlug?: string;
  pageType: "product" | "brand" | "blog" | "static" | "location";
}

function LinkCard({ href, title, subtitle }: { href: string; title: string; subtitle?: string }) {
  return (
    <Link href={href}>
      <div
        className="group flex items-center justify-between p-3 rounded-lg border border-border hover:border-primary/50 hover:bg-accent/50 transition-colors cursor-pointer"
        data-testid={`link-related-${href.replace(/\//g, "-").slice(1)}`}
      >
        <div className="min-w-0">
          <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors block truncate">
            {title}
          </span>
          {subtitle && (
            <span className="text-xs text-muted-foreground">{subtitle}</span>
          )}
        </div>
        <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 ml-2" />
      </div>
    </Link>
  );
}

function LinkSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-3 text-foreground">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {children}
      </div>
    </div>
  );
}

export function RelatedLinks({ currentProductSlug, currentBrandSlug, currentBlogSlug, pageType }: RelatedLinksProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="mt-16 space-y-8 border-t border-border pt-12"
      data-testid="section-related-links"
    >
      {pageType === "product" && currentProductSlug && (
        <ProductRelatedLinks slug={currentProductSlug} />
      )}
      {pageType === "brand" && currentBrandSlug && (
        <BrandRelatedLinks slug={currentBrandSlug} />
      )}
      {pageType === "blog" && (
        <BlogRelatedLinks currentSlug={currentBlogSlug} />
      )}
      {pageType === "static" && <StaticPageLinks />}
      {pageType === "location" && <LocationPageLinks />}
    </motion.div>
  );
}

function ProductRelatedLinks({ slug }: { slug: string }) {
  const brand = getBrandForProduct(slug);
  const related = getRelatedProducts(slug, 4);
  const otherBrands = brand ? getOtherBrands(brand.slug, 4) : brands.slice(0, 4);

  return (
    <>
      {related.length > 0 && (
        <LinkSection title="Related Tires">
          {related.map(p => (
            <LinkCard key={p.slug} href={`/${p.slug}`} title={`${p.brand} ${p.name}`} subtitle={p.position} />
          ))}
        </LinkSection>
      )}
      {brand && (
        <LinkSection title="Explore Other Brands">
          {otherBrands.map(b => (
            <LinkCard key={b.slug} href={`/${b.slug}`} title={`${b.name} Tires`} subtitle={`${b.productCount} model${b.productCount > 1 ? "s" : ""}`} />
          ))}
        </LinkSection>
      )}
      <LinkSection title="From Our Blog">
        {blogLinks.slice(0, 4).map(b => (
          <LinkCard key={b.slug} href={`/blog/${b.slug}`} title={b.title} />
        ))}
      </LinkSection>
    </>
  );
}

function BrandRelatedLinks({ slug }: { slug: string }) {
  const otherBrands = getOtherBrands(slug, 8);
  const brandProducts = products.filter(p => {
    const brand = brands.find(b => b.slug === slug);
    return brand && p.brand === brand.name;
  });

  return (
    <>
      <LinkSection title="Explore Other Brands">
        {otherBrands.map(b => (
          <LinkCard key={b.slug} href={`/${b.slug}`} title={`${b.name} Tires`} subtitle={`${b.productCount} model${b.productCount > 1 ? "s" : ""}`} />
        ))}
      </LinkSection>
      <LinkSection title="Helpful Resources">
        {blogLinks.slice(0, 4).map(b => (
          <LinkCard key={b.slug} href={`/blog/${b.slug}`} title={b.title} />
        ))}
      </LinkSection>
    </>
  );
}

function BlogRelatedLinks({ currentSlug }: { currentSlug?: string }) {
  const otherPosts = blogLinks.filter(b => b.slug !== currentSlug).slice(0, 4);
  const featuredProducts: ProductLink[] = [
    products.find(p => p.slug === "fs591")!,
    products.find(p => p.slug === "r213-ecopia")!,
    products.find(p => p.slug === "h89evo")!,
    products.find(p => p.slug === "ry617")!,
  ].filter(Boolean);

  return (
    <>
      {otherPosts.length > 0 && (
        <LinkSection title="More Articles">
          {otherPosts.map(b => (
            <LinkCard key={b.slug} href={`/blog/${b.slug}`} title={b.title} />
          ))}
        </LinkSection>
      )}
      <LinkSection title="Popular Tires">
        {featuredProducts.map(p => (
          <LinkCard key={p.slug} href={`/${p.slug}`} title={`${p.brand} ${p.name}`} subtitle={p.position} />
        ))}
      </LinkSection>
      <LinkSection title="Browse by Brand">
        {brands.slice(0, 4).map(b => (
          <LinkCard key={b.slug} href={`/${b.slug}`} title={`${b.name} Tires`} subtitle={`${b.productCount} model${b.productCount > 1 ? "s" : ""}`} />
        ))}
      </LinkSection>
    </>
  );
}

function StaticPageLinks() {
  const featuredProducts: ProductLink[] = [
    products.find(p => p.slug === "fs591")!,
    products.find(p => p.slug === "r213-ecopia")!,
    products.find(p => p.slug === "ry617")!,
    products.find(p => p.slug === "ecoplus-hs3")!,
  ].filter(Boolean);

  return (
    <>
      <LinkSection title="Our Top Brands">
        {brands.slice(0, 4).map(b => (
          <LinkCard key={b.slug} href={`/${b.slug}`} title={`${b.name} Tires`} subtitle={`${b.productCount} model${b.productCount > 1 ? "s" : ""}`} />
        ))}
      </LinkSection>
      <LinkSection title="Popular Tires">
        {featuredProducts.map(p => (
          <LinkCard key={p.slug} href={`/${p.slug}`} title={`${p.brand} ${p.name}`} subtitle={p.position} />
        ))}
      </LinkSection>
      <LinkSection title="From Our Blog">
        {blogLinks.slice(0, 4).map(b => (
          <LinkCard key={b.slug} href={`/blog/${b.slug}`} title={b.title} />
        ))}
      </LinkSection>
    </>
  );
}

function LocationPageLinks() {
  const featuredProducts: ProductLink[] = [
    products.find(p => p.slug === "fs591")!,
    products.find(p => p.slug === "r213-ecopia")!,
    products.find(p => p.slug === "h89evo")!,
    products.find(p => p.slug === "ecoplus-hs3")!,
  ].filter(Boolean);

  return (
    <>
      <LinkSection title="Our Top Brands">
        {brands.slice(0, 4).map(b => (
          <LinkCard key={b.slug} href={`/${b.slug}`} title={`${b.name} Tires`} subtitle={`${b.productCount} model${b.productCount > 1 ? "s" : ""}`} />
        ))}
      </LinkSection>
      <LinkSection title="Popular Tires">
        {featuredProducts.map(p => (
          <LinkCard key={p.slug} href={`/${p.slug}`} title={`${p.brand} ${p.name}`} subtitle={p.position} />
        ))}
      </LinkSection>
    </>
  );
}
