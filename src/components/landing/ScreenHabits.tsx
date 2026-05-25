"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function ScreenHabitsSection() {
  return (
    <section className="py-24 bg-primary text-white">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6 text-white">
            The Silent Impact of Digital Habits
          </h2>
          <p className="text-lg text-white/80 leading-relaxed mb-10 max-w-2xl mx-auto">
            It is not just about reducing screen time; it's about understanding how passive digital consumption 
            shapes their emotional resilience and attention span. Uncover the true impact of their daily routines.
          </p>
          <Link href="/assessment/start">
            <Button variant="secondary" size="lg" className="border-transparent">
              Evaluate Digital Habits
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
