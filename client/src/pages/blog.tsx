import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { blogPosts } from "@shared/blog-posts";
import { SEO } from "@/components/seo";
import { RelatedLinks } from "@/components/related-links";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

function BlogCard({ post }: { post: typeof blogPosts[0] }) {
  return (
    <motion.div variants={cardVariants}>
      <Link href={`/blog/${post.slug}`}>
        <Card className="group h-full cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300 border-border/50" data-testid={`card-blog-${post.id}`}>
          <div className="overflow-hidden rounded-t-lg">
            <img
              loading="lazy"
              src={post.image}
              alt={post.title}
              className={`w-full h-48 object-cover ${post.imagePosition === "bottom" ? "object-bottom" : "object-center"} group-hover:scale-105 transition-transform duration-300`}
            />
          </div>
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <Badge className="bg-red-100 text-red-700 hover:bg-red-200">
                {post.category}
              </Badge>
              <span className="text-sm text-muted-foreground">
                {post.date}
              </span>
            </div>
            <h2 className="text-lg font-bold mb-3 line-clamp-2 group-hover:text-primary transition-colors">
              {post.title}
            </h2>
            <p className="text-muted-foreground mb-4 line-clamp-3">
              {post.excerpt}
            </p>
            <div className="flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
              Read More
              <ArrowRight className="h-4 w-4" />
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Truck Tire Tips & Industry News | Prime Line Tires"
        description="Expert advice on commercial truck tire maintenance, selection, and industry trends from Prime Line Tires in Vernon, CA."
        canonical="/blog"
      />
      <Header />
      
      <main className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-4 italic text-primary" data-testid="text-blog-title">
              PrimeLine Tires Blog
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Expert insights, industry news, and tips for commercial fleet managers
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {blogPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </motion.div>

          <RelatedLinks pageType="blog" />
        </div>
      </main>

      <Footer />
    </div>
  );
}
