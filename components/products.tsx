'use client'

import { useCallback } from 'react'
import ProductCard from './product-card'

export default function Products() {
  const handleQuoteClick = useCallback((productTitle: string) => {
    console.log(`Quote requested for ${productTitle}`)
    // Scroll to contact section
    const contactSection = document.getElementById('contact')
    contactSection?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const handleSampleClick = useCallback((productTitle: string) => {
    console.log(`Sample requested for ${productTitle}`)
    // Could open modal or scroll to contact
  }, [])

  const handleSpecsClick = useCallback((productTitle: string) => {
    console.log(`Full specs requested for ${productTitle}`)
    // Could open PDF or detailed specs modal
  }, [])

  const products = [
    {
      id: '1',
      title: 'Standard Radiators',
      subtitle: 'Core Solution',
      description: 'Industrial-grade transformer radiators for consistent, reliable thermal management across diverse applications.',
      accentColor: 'blue',
      accentGradient: 'from-blue-500 to-cyan-400',
      centreDistance: {
        min: 700,
        max: 4000,
        value: 1400,
      },
      widthMm: 520,
      headerPipeOD: {
        min: 90,
        max: 100,
        value: 90,
      },
      finishOptions: ['Galvanised', 'Powder Coat'],
      durability: 'Standard' as const,
      efficiencyRating: 82,
      decisionSignals: [
        { icon: '⟷', label: 'Sizes from 700–4000 mm' },
        { icon: '✓', label: 'Immediate availability' },
        { icon: '₹', label: 'Most cost-effective' },
      ],
    },
    {
      id: '2',
      title: 'Finned Radiators',
      subtitle: 'Advanced Cooling',
      description: 'Enhanced heat dissipation with precision-engineered fins for high-performance thermal management.',
      accentColor: 'purple',
      accentGradient: 'from-purple-500 to-pink-400',
      centreDistance: {
        min: 700,
        max: 4000,
        value: 2100,
      },
      widthMm: 520,
      finCount: {
        min: 0,
        max: 40,
        value: 32,
      },
      headerPipeOD: {
        min: 90,
        max: 100,
        value: 100,
      },
      finishOptions: ['Galvanised', 'Stainless Steel'],
      durability: 'Premium' as const,
      efficiencyRating: 91,
      decisionSignals: [
        { icon: '▲', label: '91% thermal efficiency' },
        { icon: '⊞', label: 'Up to 40 fins' },
        { icon: '⚡', label: 'High-performance cooling' },
      ],
    },
    {
      id: '3',
      title: 'Customised Solutions',
      subtitle: 'Bespoke Engineering',
      description: 'Tailored designs for unique operational requirements, including Swan Neck and Off-side configurations.',
      accentColor: 'emerald',
      accentGradient: 'from-emerald-500 to-teal-400',
      centreDistance: {
        min: 700,
        max: 4000,
      },
      widthMm: 520,
      headerPipeOD: {
        min: 90,
        max: 100,
      },
      finishOptions: ['Custom Options Available'],
      durability: 'Extended' as const,
      efficiencyRating: 85,
      decisionSignals: [
        { icon: '◇', label: 'Fully customizable design' },
        { icon: '🔧', label: 'Swan Neck & Off-side types' },
        { icon: '↔', label: 'OEM-focused engineering' },
      ],
    },
    {
      id: '4',
      title: 'Surface Treatments',
      subtitle: 'Protective Coating',
      description: 'Corrosion-resistant finishes and protective coatings for extended operational lifespan.',
      accentColor: 'amber',
      accentGradient: 'from-amber-500 to-orange-400',
      centreDistance: {
        min: 700,
        max: 4000,
        value: 1800,
      },
      widthMm: 520,
      headerPipeOD: {
        min: 90,
        max: 100,
        value: 90,
      },
      finishOptions: ['Galvanised', 'Powder Coat', 'Epoxy'],
      durability: 'Premium' as const,
      efficiencyRating: 80,
      decisionSignals: [
        { icon: '⬢', label: '3 finish options available' },
        { icon: '🛡️', label: 'Extended corrosion protection' },
        { icon: '⏱', label: 'Premium durability' },
      ],
    },
  ]

  return (
    <section id="products" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center space-y-6 mb-20 animate-fadeInUp">
          <span className="inline-block text-primary text-xs font-bold tracking-widest uppercase px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
            Product Portfolio
          </span>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-tight">
            Engineered for <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">Performance</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            State-of-the-art transformer radiators and components. Precision-engineered for reliability, thermal excellence, and OEM integration.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`animate-fadeInUp stagger-${index + 1} opacity-0`}
            >
              <ProductCard
                {...product}
                onQuoteClick={() => handleQuoteClick(product.title)}
                onSampleClick={() => handleSampleClick(product.title)}
                onSpecsClick={() => handleSpecsClick(product.title)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
