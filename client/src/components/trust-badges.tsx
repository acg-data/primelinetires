import { Star, Shield, Award, Users } from "lucide-react";
import { SiGoogle, SiYelp } from "react-icons/si";
import { motion } from "framer-motion";

export function TrustBadges() {
  return (
    <section className="py-8 bg-muted/50 border-y border-border">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-16"
        >
          <div className="flex items-center gap-3" data-testid="badge-google-rating">
            <div className="flex items-center gap-1">
              <SiGoogle className="h-6 w-6 text-muted-foreground" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">5.0 Rating</span>
            </div>
          </div>

          <div className="flex items-center gap-3" data-testid="badge-yelp-rating">
            <div className="flex items-center gap-1">
              <SiYelp className="h-6 w-6 text-muted-foreground" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">5.0 Rating</span>
            </div>
          </div>

          <div className="flex items-center gap-3" data-testid="badge-licensed">
            <Shield className="h-8 w-8 text-primary" />
            <div className="flex flex-col">
              <span className="font-semibold text-sm">Licensed & Insured</span>
              <span className="text-xs text-muted-foreground">CA Dealer</span>
            </div>
          </div>

          <div className="flex items-center gap-3" data-testid="badge-experience">
            <Award className="h-8 w-8 text-primary" />
            <div className="flex flex-col">
              <span className="font-semibold text-sm">30+ Years</span>
              <span className="text-xs text-muted-foreground">In Business</span>
            </div>
          </div>

          <div className="flex items-center gap-3" data-testid="badge-family-owned">
            <Users className="h-8 w-8 text-primary" />
            <div className="flex flex-col">
              <span className="font-semibold text-sm">Family Owned</span>
              <span className="text-xs text-muted-foreground">Local Business</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
