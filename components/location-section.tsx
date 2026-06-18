"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  GraduationCap,
  Building,
  Train,
  Hospital,
  Navigation,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig, nearbyPlaces } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  college: GraduationCap,
  office: Building,
  metro: Train,
  hospital: Hospital,
};

export function LocationSection() {
  return (
    <section id="location" className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Location
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-4 text-balance">
            Prime Location, Perfect Connectivity
          </h2>
          <p className="text-muted-foreground text-lg">
            Strategically located in Uttam Nagar with excellent connectivity to
            colleges, offices, and public transport via Nawada Metro Station.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden shadow-lg border h-[400px] lg:h-full min-h-[400px]"
          >
            <iframe
              src={siteConfig.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Katyani Home Location"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />
          </motion.div>

          {/* Location Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {/* Address Card */}
            <div className="bg-background rounded-2xl p-6 border mb-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Our Address
                  </h3>
                  <p className="text-muted-foreground">{siteConfig.address}</p>
                  <Button
                    variant="link"
                    className="px-0 text-primary h-auto mt-2"
                    asChild
                  >
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(
                        siteConfig.address
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Navigation className="w-4 h-4 mr-1" />
                      Get Directions
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            {/* Nearby Places */}
            <div className="bg-background rounded-2xl p-6 border">
              <h3 className="font-semibold text-foreground mb-4">
                Nearby Landmarks
              </h3>
              <div className="space-y-4">
                {nearbyPlaces.map((place, index) => {
                  const Icon = iconMap[place.type] || MapPin;
                  return (
                    <motion.div
                      key={place.name}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center justify-between py-2 border-b last:border-0"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                          <Icon className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-foreground">{place.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {place.distance}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Transport Info */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-background rounded-xl p-4 border text-center">
                <div className="text-2xl font-bold text-primary">5 min</div>
                <div className="text-sm text-muted-foreground">
                  Walk to Metro
                </div>
              </div>
              <div className="bg-background rounded-xl p-4 border text-center">
                <div className="text-2xl font-bold text-primary">10 min</div>
                <div className="text-sm text-muted-foreground">
                  Drive to CBD
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
