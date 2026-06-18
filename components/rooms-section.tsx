"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { roomTypes } from "@/lib/data";
import Link from "next/link";

const availabilityConfig = {
  available: {
    label: "Available",
    className: "bg-primary/10 text-primary border-primary/20",
  },
  limited: {
    label: "Limited",
    className: "bg-accent/10 text-accent border-accent/20",
  },
  full: {
    label: "Fully Booked",
    className: "bg-destructive/10 text-destructive border-destructive/20",
  },
};

export function RoomsSection() {
  return (
    <section id="rooms" className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Room Types
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-4 text-balance">
            Choose Your Perfect Space
          </h2>
          <p className="text-muted-foreground text-lg">
            From private single rooms to budget-friendly shared options,
            we have the perfect accommodation for everyone.
          </p>
        </motion.div>

        {/* Room Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {roomTypes.map((room, index) => {
            const availability =
              availabilityConfig[
                room.availability as keyof typeof availabilityConfig
              ];

            return (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden h-full hover:shadow-xl transition-shadow group">
                  {/* Room Image */}
                  <div className="relative h-56 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                      style={{
                        backgroundImage: `url('https://images.unsplash.com/photo-${
                          index === 0
                            ? "1631049307264-da0ec9d70304"
                            : index === 1
                            ? "1595526114035-0d45ed16cfbf"
                            : "1555854877-bab0e564b8d5"
                        }?q=80&w=800&auto=format&fit=crop')`,
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />

                    {/* Availability Badge */}
                    <Badge
                      variant="outline"
                      className={`absolute top-4 right-4 ${availability.className}`}
                    >
                      {availability.label}
                    </Badge>

                    {/* Discount Badge */}
                    {room.originalPrice > room.price && (
                      <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">
                        <Sparkles className="w-3 h-3 mr-1" />
                        Save ₹{(room.originalPrice - room.price).toLocaleString(
                          "en-IN"
                        )}
                      </Badge>
                    )}
                  </div>

                  <CardHeader className="pb-2">
                    <h3 className="text-xl font-bold text-foreground">
                      {room.name}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {room.description}
                    </p>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Price */}
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-primary">
                        ₹{room.price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-muted-foreground">/month</span>
                      {room.originalPrice > room.price && (
                        <span className="text-sm text-muted-foreground line-through">
                          ₹{room.originalPrice.toLocaleString("en-IN")}
                        </span>
                      )}
                    </div>

                    {/* Features */}
                    <ul className="space-y-2">
                      {room.features.slice(0, 4).map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <Check className="w-4 h-4 text-primary shrink-0" />
                          {feature}
                        </li>
                      ))}
                      {room.features.length > 4 && (
                        <li className="text-sm text-primary font-medium">
                          +{room.features.length - 4} more amenities
                        </li>
                      )}
                    </ul>

                    {/* CTA */}
                    <Button asChild className="w-full mt-4">
                      <Link href="#booking">Book This Room</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
