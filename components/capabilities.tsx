export default function Capabilities() {
  const capabilities = [
    {
      icon: '🔧',
      title: 'Precision Manufacturing',
      description: 'Advanced machinery and automation for exact specifications and consistency',
    },
    {
      icon: '✓',
      title: 'Quality Control',
      description: 'Industry-standard testing and rigorous quality assurance protocols',
    },
    {
      icon: '🎯',
      title: 'Custom Design',
      description: 'Tailored solutions designed to meet your specific requirements',
    },
    {
      icon: '📊',
      title: 'Technical Support',
      description: 'Expert engineering guidance and ongoing technical assistance',
    },
  ]

  return (
    <section id="capabilities" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="space-y-4 inline-block text-center max-w-2xl">
            <span className="inline-block text-primary text-sm font-semibold tracking-widest">
              OUR CAPABILITIES
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Engineering Excellence</h2>
            <p className="text-base text-muted-foreground">
              State-of-the-art manufacturing combined with precision engineering and quality control
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((cap, index) => (
            <div key={index} className={`p-6 bg-card rounded-lg border border-border/50 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-1 animate-fadeInUp stagger-${index + 1} opacity-0`}>
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">{cap.icon}</div>
              <h3 className="text-lg font-semibold mb-2 text-foreground hover:text-primary transition-colors duration-300">{cap.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{cap.description}</p>
            </div>
          ))}
        </div>

        {/* Technical Specs Table */}
        <div className="mt-16 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground">Specification</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground">Range / Value</th>
              </tr>
            </thead>
            <tbody>
              {[
                { spec: 'Centre Distance', value: '700 mm to 4000 mm' },
                { spec: 'Width', value: '520 mm' },
                { spec: 'Fins Configuration', value: 'Up to 40 fins (90mm / 100mm OD)' },
                { spec: 'Customization', value: 'Swan Neck, Off-side, Custom designs' },
                { spec: 'Surface Treatment', value: 'Galvanised & other finishes available' },
              ].map((row, idx) => (
                <tr key={idx} className="border-b border-border/50 hover:bg-card/50 transition-colors">
                  <td className="py-3 px-4 text-muted-foreground">{row.spec}</td>
                  <td className="py-3 px-4 font-medium text-foreground">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
