"use client";

import { motion } from "framer-motion";
import Header from "@/components/ecommerce/Header";
import Footer from "@/components/ecommerce/Footer";
import CartDrawer from "@/components/ecommerce/CartDrawer";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-24 pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">
              Get in touch
            </h1>
            <p className="text-lg leading-8 text-muted-foreground">
              Have a question about an order, our products, or just want to say hi? We're here to help.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24 items-start">
            {/* Contact Info & Map */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-foreground mb-8">Contact Information</h2>
              <dl className="space-y-6 text-base leading-7 text-muted-foreground">
                <div className="flex gap-x-4">
                  <dt className="flex-none">
                    <span className="sr-only">Address</span>
                    <MapPin className="h-7 w-6 text-accent-500" aria-hidden="true" />
                  </dt>
                  <dd>
                    123 Commerce St.<br />
                    New York, NY 10001<br />
                    United States
                  </dd>
                </div>
                <div className="flex gap-x-4">
                  <dt className="flex-none">
                    <span className="sr-only">Telephone</span>
                    <Phone className="h-7 w-6 text-accent-500" aria-hidden="true" />
                  </dt>
                  <dd>
                    <a className="hover:text-foreground transition-colors" href="tel:+1 (555) 123-4567">
                      +1 (555) 123-4567
                    </a>
                  </dd>
                </div>
                <div className="flex gap-x-4">
                  <dt className="flex-none">
                    <span className="sr-only">Email</span>
                    <Mail className="h-7 w-6 text-accent-500" aria-hidden="true" />
                  </dt>
                  <dd>
                    <a className="hover:text-foreground transition-colors" href="mailto:support@fmart.com">
                      support@fmart.com
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-12 rounded-3xl overflow-hidden border border-border shadow-card h-80 bg-muted">
                {/* Simplified Map representation for UI */}
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.2527998699!2d-74.14448787425354!3d40.6976312333805!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location"
                  className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                ></iframe>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.form
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              action="#"
              method="POST"
              className="rounded-3xl border border-border bg-card p-8 sm:p-10 shadow-elevated"
            >
              <h2 className="text-2xl font-bold text-foreground mb-8">Send us a message</h2>
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="first-name" className="block text-sm font-semibold leading-6 text-foreground">
                      First name
                    </label>
                    <div className="mt-2.5">
                      <input
                        type="text"
                        name="first-name"
                        id="first-name"
                        autoComplete="given-name"
                        className="block w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground shadow-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 sm:text-sm sm:leading-6 input-glow outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="last-name" className="block text-sm font-semibold leading-6 text-foreground">
                      Last name
                    </label>
                    <div className="mt-2.5">
                      <input
                        type="text"
                        name="last-name"
                        id="last-name"
                        autoComplete="family-name"
                        className="block w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground shadow-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 sm:text-sm sm:leading-6 input-glow outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="email" className="block text-sm font-semibold leading-6 text-foreground">
                      Email
                    </label>
                    <div className="mt-2.5">
                      <input
                        type="email"
                        name="email"
                        id="email"
                        autoComplete="email"
                        className="block w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground shadow-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 sm:text-sm sm:leading-6 input-glow outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="phone-number" className="block text-sm font-semibold leading-6 text-foreground">
                      Phone number
                    </label>
                    <div className="mt-2.5">
                      <input
                        type="tel"
                        name="phone-number"
                        id="phone-number"
                        autoComplete="tel"
                        className="block w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground shadow-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 sm:text-sm sm:leading-6 input-glow outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="block text-sm font-semibold leading-6 text-foreground">
                      Message
                    </label>
                    <div className="mt-2.5">
                      <textarea
                        name="message"
                        id="message"
                        rows={4}
                        className="block w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground shadow-sm focus:border-brand-500 focus:ring-1 focus:ring-brand-500 sm:text-sm sm:leading-6 input-glow outline-none transition-all resize-none"
                        defaultValue={''}
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-8 flex justify-end">
                  <button
                    type="submit"
                    className="rounded-full gradient-brand px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:shadow-brand transition-all hover:-translate-y-0.5"
                  >
                    Send message
                  </button>
                </div>
              </div>
            </motion.form>
          </div>
        </div>
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
