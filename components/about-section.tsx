"use client";

import { motion } from "framer-motion";
import { Shield, Heart, Users, Home } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Safe & Secure",
    description:
      "24/7 CCTV surveillance, biometric access, and dedicated security staff ensure your complete safety.",
  },
  {
    icon: Heart,
    title: "Homely Comfort",
    description:
      "Well-furnished rooms with quality mattresses, AC, and all modern amenities for a comfortable stay.",
  },
  {
    icon: Users,
    title: "Vibrant Community",
    description:
      "Join a community of like-minded students and professionals. Regular events and networking opportunities.",
  },
  {
    icon: Home,
    title: "Home-cooked Meals",
    description:
      "Enjoy nutritious, home-style meals prepared fresh daily. Vegetarian and non-vegetarian options available.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 mb-6 text-balance">
              More Than Just a Place to Stay
            </h2>
            <p className="text-muted-foreground text-lg mb-6 text-pretty">
              At Katyani Home, we believe that finding the right accommodation is
              crucial for your success. Whether you&apos;re a student pursuing
              your dreams or a professional building your career, we provide the
              perfect environment to thrive.
            </p>
            <p className="text-muted-foreground mb-8 text-pretty">
              With over 5 years of experience in hospitality, we&apos;ve created
              a space that feels like home. Our dedicated team ensures that
              every resident receives personalized attention and care, making
              your stay comfortable and memorable.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-background rounded-xl p-4 border">
                <div className="text-2xl font-bold text-primary">98%</div>
                <div className="text-sm text-muted-foreground">
                  Occupancy Rate
                </div>
              </div>
              <div className="bg-background rounded-xl p-4 border">
                <div className="text-2xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">
                  Room Capacity
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-background rounded-2xl p-6 border hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
