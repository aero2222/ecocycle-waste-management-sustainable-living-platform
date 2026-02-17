import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Leaf, Users, Target, Globe, Heart, Award } from 'lucide-react';
import { motion } from 'framer-motion';
export function AboutPage() {
  return (
    <AppLayout container>
      <div className="max-w-4xl mx-auto space-y-16 py-8">
        {/* Hero Section */}
        <section className="text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="outline" className="mb-4 px-4 py-1.5 text-sm border-primary/20 bg-primary/5 text-primary rounded-full">
              Our Story
            </Badge>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
              Empowering a Sustainable Future
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              EcoCycle is more than just a platform; it's a movement. We believe that small, everyday actions can lead to monumental changes for our planet.
            </p>
          </motion.div>
        </section>
        {/* Mission & Vision */}
        <section className="grid md:grid-cols-2 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="h-full bg-gradient-to-br from-green-50 to-transparent dark:from-green-900/10 border-border/50 shadow-soft">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 mb-4">
                  <Target className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold font-display">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To democratize waste management education and inspire creativity through upcycling. We aim to make sustainable living accessible, fun, and rewarding for everyone, everywhere.
                </p>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="h-full bg-gradient-to-br from-blue-50 to-transparent dark:from-blue-900/10 border-border/50 shadow-soft">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4">
                  <Globe className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold font-display">Our Vision</h2>
                <p className="text-muted-foreground leading-relaxed">
                  A world where waste is viewed not as trash, but as a resource. We envision a circular economy driven by community innovation, where every item is given a second life.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </section>
        {/* Core Values */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold font-display mb-4">Our Core Values</h2>
            <p className="text-muted-foreground">The principles that guide every decision we make.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: Heart, title: "Community First", desc: "We build for people, fostering connections through shared eco-goals." },
              { icon: Leaf, title: "Sustainability", desc: "Every feature is designed to reduce carbon footprints and waste." },
              { icon: Award, title: "Innovation", desc: "Leveraging technology like AI to solve complex environmental challenges." }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center p-6 rounded-2xl bg-card border border-border/50 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 mx-auto rounded-full bg-secondary/50 flex items-center justify-center text-foreground mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
        {/* Team Section */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold font-display mb-4">Meet the Team</h2>
            <p className="text-muted-foreground">Passionate individuals dedicated to the planet.</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "Sarah Green", role: "Founder & CEO" },
              { name: "David Chen", role: "Head of Sustainability" },
              { name: "Maya Patel", role: "Community Lead" },
              { name: "James Wilson", role: "Lead Engineer" }
            ].map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group text-center"
              >
                <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-background shadow-lg group-hover:scale-105 transition-transform duration-300">
                  <img 
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${member.name}`} 
                    alt={member.name}
                    className="w-full h-full object-cover bg-secondary"
                  />
                </div>
                <h3 className="font-bold text-lg">{member.name}</h3>
                <p className="text-sm text-primary font-medium">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </section>
        {/* Sustainability Goals */}
        <section className="bg-primary/5 rounded-3xl p-8 md:p-12 text-center space-y-6">
          <h2 className="text-3xl font-bold font-display">Our 2025 Goals</h2>
          <div className="grid md:grid-cols-3 gap-8 pt-4">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">1M+</div>
              <p className="text-muted-foreground font-medium">Items Recycled</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50k+</div>
              <p className="text-muted-foreground font-medium">Active Users</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">100+</div>
              <p className="text-muted-foreground font-medium">Partner Cities</p>
            </div>
          </div>
        </section>
      </div>
    </AppLayout>
  );
}