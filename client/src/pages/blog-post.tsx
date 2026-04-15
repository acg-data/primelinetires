import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, Share2 } from "lucide-react";
import { Link, useParams } from "wouter";
import { getBlogPostBySlug } from "@shared/blog-posts";
import { useToast } from "@/hooks/use-toast";
import { SEO, buildBlogPostJsonLd, buildBreadcrumbJsonLd } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

export default function BlogPostPage() {
  const params = useParams<{ slug: string }>();
  const post = getBlogPostBySlug(params.slug);
  const { toast } = useToast();

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: "Link copied!",
      description: "The article link has been copied to your clipboard.",
    });
  };

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-4">Blog Post Not Found</h1>
            <Link href="/blog">
              <Button variant="outline" data-testid="button-back-to-blog">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Blog
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={`${post.title} | Prime Line Tires Blog`}
        description={post.excerpt.slice(0, 155)}
        canonical={`/blog/${post.slug}`}
        jsonLd={[
          buildBlogPostJsonLd({
            title: post.title,
            description: post.excerpt,
            datePublished: post.date,
            author: post.author,
            image: post.image,
            url: `/blog/${post.slug}`,
          }),
          buildBreadcrumbJsonLd([
            { name: "Home", url: "/" },
            { name: "Blog", url: "/blog" },
            { name: post.title, url: `/blog/${post.slug}` },
          ]),
        ]}
      />
      <Header />
      
      <main className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/blog">
              <Button variant="ghost" className="mb-8" data-testid="button-back-to-blog">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Blog
              </Button>
            </Link>

            <Card className="border-0 shadow-none">
              <CardContent className="p-0">
                <div className="overflow-hidden rounded-lg mb-8">
                  <img
                    loading="lazy"
                    src={post.image}
                    alt={post.title}
                    className={`w-full h-[400px] object-cover ${post.imagePosition === "bottom" ? "object-bottom" : "object-center"}`}
                    data-testid="img-blog-hero"
                  />
                </div>

                <div className="max-w-3xl mx-auto">
                  <div className="flex items-center gap-3 mb-4 flex-wrap">
                    <Badge className="bg-red-100 text-red-700 hover:bg-red-200">
                      {post.category}
                    </Badge>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <User className="h-4 w-4" />
                      {post.author}
                    </div>
                  </div>

                  <h1 className="text-4xl md:text-5xl font-bold mb-6 italic text-primary" data-testid="text-blog-post-title">
                    {post.title}
                  </h1>

                  <p className="text-xl text-muted-foreground mb-8">
                    {post.excerpt}
                  </p>

                  <div className="prose prose-lg max-w-none dark:prose-invert">
                    <div 
                      className="blog-content [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-8 [&_h2]:mb-4 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mt-6 [&_h3]:mb-3 [&_p]:mb-4 [&_p]:leading-relaxed [&_ul]:mb-4 [&_ul]:pl-6 [&_li]:mb-2 [&_strong]:font-semibold"
                      dangerouslySetInnerHTML={{ __html: post.content }}
                    />
                  </div>

                  <div className="mt-12 pt-8 border-t border-border">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div className="flex items-center gap-2">
                        <Share2 className="h-5 w-5 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          Share this article
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={copyLink} data-testid="button-copy-link">
                          Copy Link
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <RelatedLinks pageType="blog" currentBlogSlug={params.slug} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
