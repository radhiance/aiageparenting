"use client"

import { motion } from "framer-motion"

export function WhyMattersSection() {
  return (
    <section className="py-20 bg-white border-y border-gray-100">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-6">
            The 3–6 Age Window Defines Their Foundation
          </h2>
          <p className="text-lg text-text-muted leading-relaxed max-w-3xl mx-auto">
            During these critical years, your child forms the cognitive architecture they will rely on for life. 
            In an unpredictable, technology-driven future, academic skills alone are no longer enough. 
            We must build their capacity to adapt, empathize, and think critically.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
