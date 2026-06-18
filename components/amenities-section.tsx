"use client";

import { motion } from "framer-motion";
import {
  Wifi,
  Snowflake,
  WashingMachine,
  UtensilsCrossed,
  Cctv,
  Car,
  Zap,
  Sparkles,
  Droplets,
  BookOpen,
  Shield,
  Heart,
} from "lucide-react";
import { amenities } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  Wifi,
  Snowflake,
  WashingMachine,
  UtensilsCrossed,
  Cctv,
  Car,
  Zap,
  Sparkles,
  Droplets,
  BookOpen,
  Shield,
  Heart,
};

export function AmenitiesSection() {
  return (
    <section id="amenities" className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Amenities
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-4 text-balance">
            Everything You Need
          </h2>
          <p className="text-muted-foreground text-lg">
            We&apos;ve thought of everything so you can focus on what matters
            most - your studies and career.
          </p>
        </motion.div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {amenities.map((amenity, index) => {
            const Icon = iconMap[amenity.icon] || Sparkles;

            return (
              <motion.div
                key={amenity.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group"
              >
                <div className="bg-background rounded-2xl p-6 border h-full hover:shadow-lg hover:border-primary/20 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">
                    {amenity.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {amenity.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground">
            All amenities included in your rent. No hidden charges.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
