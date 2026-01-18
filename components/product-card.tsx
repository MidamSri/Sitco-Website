'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface Specification {
  min?: number
  max?: number
  value?: number
}

interface DecisionSignal {
  icon: string
  label: string
}

interface ProductCardProps {
  id: string
  title: string
  subtitle: string
  description: string
  accentColor: string
  accentGradient: string
  centreDistance: Specification
  widthMm: number
  finCount?: Specification
  headerPipeOD: Specification
  finishOptions: string[]
  durability: 'Standard' | 'Extended' | 'Premium'
  efficiencyRating: number
  decisionSignals: DecisionSignal[]
  onQuoteClick?: () => void
  onSampleClick?: () => void
  onSpecsClick?: () => void
}

export default function ProductCard({
  id,
  title,
  subtitle,
  description,
  accentColor,
  accentGradient,
  centreDistance,
  widthMm,
  finCount,
  headerPipeOD,
  finishOptions,
  durability,
  efficiencyRating,
  decisionSignals,
  onQuoteClick,
  onSampleClick,
  onSpecsClick,
}: ProductCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const signals = decisionSignals; // Declare the signals variable

  return (
    <div className="group relative h-full flex flex-col">
      {/* Main Card - Collapsed State */}
      <div
        className={`relative rounded-2xl border border-border/40 bg-card/60 backdrop-blur-sm p-7 transition-all duration-500 overflow-hidden flex flex-col flex-grow
          hover:border-border/80 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1
          ${isExpanded ? 'rounded-b-none border-b-0' : 'hover:cursor-pointer'}`}
        onClick={() => !isExpanded && setIsExpanded(true)}
      >
        {/* Top accent bar */}
        <div className={`absolute top-0 left-0 h-1 w-full bg-gradient-to-r ${accentGradient}`} />

        {/* Category label */}
        <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground/60 mb-3">
          {subtitle}
        </p>

        {/* Product name */}
        <h3 className={`text-2xl font-bold mb-2 leading-tight bg-clip-text text-transparent bg-gradient-to-r ${accentGradient}`}>
          {title}
        </h3>

        {/* One-line value prop */}
        <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-grow">
          {description}
        </p>

        {/* Decision signals - 3 key benefits */}
        <div className="space-y-3 mb-7 border-t border-border/30 pt-6">
          {decisionSignals.map((signal, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span className="text-lg opacity-60 flex-shrink-0">{signal.icon}</span>
              <span className="text-sm text-foreground font-medium">{signal.label}</span>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="flex justify-end gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation()
              setIsExpanded(!isExpanded)
            }}
            className={`px-4 py-3 rounded-lg border border-border/40 bg-card/40 hover:bg-card/60 transition-all duration-300
              flex items-center justify-center hover:border-primary/40`}
            aria-label="View technical details"
          >
            <ChevronDown
              className={`w-5 h-5 transition-transform duration-500 ${isExpanded ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* Expanded Technical Details Section */}
      {isExpanded && (
        <div className="rounded-b-2xl border border-t-0 border-border/40 bg-muted/30 backdrop-blur-sm p-7 space-y-6 animate-slideInLeft">
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-muted-foreground/70 mb-4">
              Technical Specifications
            </h4>

            {/* Specs Grid */}
            <div className="space-y-4">
              {/* Centre Distance */}
              <div className="flex justify-between items-start pb-4 border-b border-border/20">
                <div>
                  <p className="text-xs text-muted-foreground/70 uppercase tracking-wide font-semibold">
                    Centre Distance
                  </p>
                  <p className="text-sm text-foreground mt-1">
                    {centreDistance.min && centreDistance.max
                      ? `${centreDistance.min}–${centreDistance.max} mm`
                      : 'Custom range'}
                  </p>
                </div>
              </div>

              {/* Width */}
              <div className="flex justify-between items-start pb-4 border-b border-border/20">
                <div>
                  <p className="text-xs text-muted-foreground/70 uppercase tracking-wide font-semibold">
                    Width
                  </p>
                  <p className="text-sm text-foreground mt-1">{widthMm} mm</p>
                </div>
              </div>

              {/* Fin Count (if applicable) */}
              {finCount && (
                <div className="flex justify-between items-start pb-4 border-b border-border/20">
                  <div>
                    <p className="text-xs text-muted-foreground/70 uppercase tracking-wide font-semibold">
                      Fin Count
                    </p>
                    <p className="text-sm text-foreground mt-1">
                      {finCount.max ? `Up to ${finCount.max}` : 'Configurable'}
                    </p>
                  </div>
                </div>
              )}

              {/* Header Pipe OD */}
              <div className="flex justify-between items-start pb-4 border-b border-border/20">
                <div>
                  <p className="text-xs text-muted-foreground/70 uppercase tracking-wide font-semibold">
                    Header Pipe OD
                  </p>
                  <p className="text-sm text-foreground mt-1">
                    {headerPipeOD.min && headerPipeOD.max
                      ? `${headerPipeOD.min}–${headerPipeOD.max} mm`
                      : 'Custom'}
                  </p>
                </div>
              </div>

              {/* Efficiency */}
              <div className="flex justify-between items-start pb-4 border-b border-border/20">
                <div>
                  <p className="text-xs text-muted-foreground/70 uppercase tracking-wide font-semibold">
                    Thermal Efficiency
                  </p>
                  <p className="text-sm text-foreground mt-1">{efficiencyRating}%</p>
                </div>
              </div>

              {/* Durability */}
              <div className="flex justify-between items-start pb-4 border-b border-border/20">
                <div>
                  <p className="text-xs text-muted-foreground/70 uppercase tracking-wide font-semibold">
                    Durability Grade
                  </p>
                  <p className="text-sm text-foreground mt-1 capitalize">{durability}</p>
                </div>
              </div>

              {/* Finish Options */}
              <div>
                <p className="text-xs text-muted-foreground/70 uppercase tracking-wide font-semibold mb-2">
                  Available Finishes
                </p>
                <div className="flex flex-wrap gap-2">
                  {finishOptions.map((option, idx) => (
                    <span
                      key={idx}
                      className="inline-flex px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full border border-primary/20"
                    >
                      {option}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Secondary CTA in expanded state */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              onSpecsClick?.()
            }}
            className="w-full py-2.5 px-4 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors duration-300 border border-border/30 rounded-lg hover:border-border/60 hover:bg-card/30"
          >
            Download Full Technical Datasheet
          </button>
        </div>
      )}
    </div>
  )
}
