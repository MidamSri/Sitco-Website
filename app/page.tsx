'use client'

import { useState, useEffect } from 'react'
import { Menu, X, ChevronRight, ArrowRight } from 'lucide-react'
import Header from '@/components/header'
import Hero from '@/components/hero'
import About from '@/components/about'
import Products from '@/components/products'
import Capabilities from '@/components/capabilities'
import ValueProp from '@/components/value-prop'
import Contact from '@/components/contact'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <Capabilities />
        <ValueProp />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
