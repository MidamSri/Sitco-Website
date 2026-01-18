# ProductCard Component Documentation

## Overview

The `ProductCard` component is a semantic, accessibility-first React component designed for displaying technical product specifications in an engineer-friendly interface. Every visualization is meaningful and conveys real data—no decorative bars.

## Data Model

```typescript
interface ProductCardProps {
  // Identity & Display
  id: string
  title: string
  subtitle: string
  description: string

  // Visual Theme
  accentColor: string // e.g., 'blue', 'purple', 'emerald', 'amber'
  accentGradient: string // e.g., 'from-blue-500 to-cyan-400'

  // Technical Specifications
  centreDistance: Specification // mm
  widthMm: number // mm
  finCount?: Specification // optional, for finned radiators
  headerPipeOD: Specification // mm OD
  finishOptions: string[] // e.g., ["Galvanised", "Powder Coat"]
  durability: 'Standard' | 'Extended' | 'Premium'
  efficiencyRating: number // 0-100 percentile

  // Callbacks
  onQuoteClick?: () => void
  onSampleClick?: () => void
  onSpecsClick?: () => void
}

interface Specification {
  min?: number // e.g., 700
  max?: number // e.g., 4000
  value?: number // e.g., 1400 (specific instance)
}
```

## Specification Examples

### Centre Distance
Displays a range bar visualizing the product's available range vs. factory capability.

```typescript
{
  centreDistance: {
    min: 700,
    max: 4000,
    value: 1400 // Optional: show a marker for this specific value
  }
}
```

**Output:**
- Range visualization: 700–4000 mm total capability
- Marker dot at 1400 mm if `value` is provided
- Tooltip: "Available distance between radiator centres"

### Width
Shows a compact numeric chip (no bar—width is typically single value).

```typescript
{
  widthMm: 520
}
```

**Output:**
- Chip: "• 520 mm"

### Fin Count (Conditional)
For finned radiators, shows discrete segmented steps (0–40 fins).

```typescript
{
  finCount: {
    max: 40,
    value: 32 // Optional: fills 32 of 40 segments
  }
}
```

**Output:**
- 8-segment bar, 6.4 segments filled (proportional)
- Label: "32 / 40 fins"
- Tooltip: "Affects heat dissipation performance"

Omit `finCount` entirely for non-finned products.

### Header Pipe OD
Shows a range with two ticks (90 mm and 100 mm) and optional marker.

```typescript
{
  headerPipeOD: {
    min: 90,
    max: 100,
    value: 90 // Shows tick at 90 mm
  }
}
```

**Output:**
- Range bar with ticks at 90 mm (left) and 100 mm (right)
- Fill up to selected value
- Label: "90 mm (standard)" or "100 mm (large)"
- Tooltip: "Outside diameter of header pipes"

### Finish Options
Badges/chips—no visualization bar needed.

```typescript
{
  finishOptions: ["Galvanised", "Powder Coat", "Stainless Steel"]
}
```

**Output:**
- Three badge chips, each labeled

### Durability
Explicit label with color coding (no bars).

```typescript
{
  durability: "Premium" // or "Standard" | "Extended"
}
```

**Output:**
- Colored chip: "Premium" (amber), "Extended" (cyan), "Standard" (muted)

### Efficiency Rating
Single-line stat with progress bar (0–100).

```typescript
{
  efficiencyRating: 91 // percentile
}
```

**Output:**
- Label: "Efficiency"
- Value: "91%"
- Fill bar: 91% width
- Tooltip: "Relative to SITCO standard baseline"

## Accessibility Features

### ARIA Labels
All numeric values include units and semantic descriptions:
- `aria-label="Centre distance range 700 to 4000 millimetres"`
- Specification ranges include readable text equivalents

### Keyboard Navigation
- All bars and interactive elements are focusable
- Tooltips appear on hover/focus
- No redundant landmarks

### Semantic HTML
- Progress bars use `role="progressbar"` only when measuring progress
- Decorative elements use `aria-hidden="true"`
- All labels are explicit `<label>` elements

## Usage Example

```typescript
import ProductCard from '@/components/product-card'

export default function Products() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      <ProductCard
        id="1"
        title="Standard Radiators"
        subtitle="Core Solution"
        description="Industrial-grade transformer radiators for consistent, reliable thermal management."
        accentColor="blue"
        accentGradient="from-blue-500 to-cyan-400"
        centreDistance={{ min: 700, max: 4000, value: 1400 }}
        widthMm={520}
        headerPipeOD={{ min: 90, max: 100, value: 90 }}
        finishOptions={['Galvanised', 'Powder Coat']}
        durability="Standard"
        efficiencyRating={82}
        onQuoteClick={() => console.log('Quote clicked')}
        onSampleClick={() => console.log('Sample clicked')}
        onSpecsClick={() => console.log('Specs clicked')}
      />
    </div>
  )
}
```

## Visual Semantics

### Color Coding by Metric Type

- **Blue/Cyan**: Dimensional data (centre distance, width, pipe OD)
- **Purple/Pink**: Performance metrics (fin count, cooling)
- **Emerald/Teal**: Customization & flexibility specs
- **Amber/Orange**: Durability, coatings, protective measures

### Interaction Patterns

- **Hover state**: Card lifts, glow effect, accent bar expands
- **Range markers**: Appear with micro-animation on load (fade + slide)
- **Tooltips**: Keyboard-accessible, appear on hover/focus with 1-line explanation
- **CTA buttons**: Always visible; sample/specs buttons appear only on hover

## Responsive Design

- **Mobile (<480px)**: Stack all spec values vertically
- **Tablet (480–768px)**: 2-column layout for finish badges
- **Desktop (>768px)**: Full grid layout with all details visible

All numeric labels, units, and tooltips remain readable at all breakpoints.

## Acceptance Checklist

✅ Every bar/visual has a clear label explaining what it measures
✅ Numeric values shown when available; capability text ("Up to 40 fins") when not
✅ Tooltips appear on hover/focus with units + one-line explanation
✅ Cards are responsive and maintain readability at <480px width
✅ All elements use semantic HTML and ARIA labels
✅ No decorative unlabeled bars or visualizations
✅ Consistent color semantics across all card instances
✅ Keyboard navigation fully supported
✅ Micro-animations for range markers and hover transitions

## Integration

The `ProductCard` component is used in `/components/products.tsx`, which imports it and populates 4 example cards (Standard, Finned, Customised, Surface Treatments). Each card receives different data to demonstrate the full range of the component's capabilities.

To add a new product card:
1. Create a new product object matching the data model
2. Pass it as props to `<ProductCard {...productData} />`
3. Customize `accentColor` and `accentGradient` for visual variety
