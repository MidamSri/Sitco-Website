export default function ValueProp() {
  const values = [
    {
      number: '01',
      title: 'Timely Delivery',
      description: 'Efficient production scheduling ensures on-time delivery for your projects',
    },
    {
      number: '02',
      title: 'OEM-Focused Manufacturing',
      description: 'Dedicated to meeting the specific needs of transformer OEM manufacturers',
    },
    {
      number: '03',
      title: 'Custom Design Capability',
      description: 'Flexibility to accommodate unique design requirements and specifications',
    },
    {
      number: '04',
      title: 'Industry-Standard Quality',
      description: 'Quality and testing protocols aligned with international standards',
    },
  ]

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16 animate-fadeInUp">
          <span className="inline-block text-primary text-sm font-semibold tracking-widest">
            WHY SITCO
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Your Trusted Manufacturing Partner</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {values.map((value, index) => (
            <div key={index} className={`flex gap-6 animate-fadeInUp stagger-${index + 1} opacity-0 hover:translate-x-2 transition-transform duration-300`}>
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded bg-primary/10 border border-primary/20 hover:border-primary/50 hover:bg-primary/20 transition-all duration-300">
                  <span className="text-lg font-bold text-primary">{value.number}</span>
                </div>
              </div>
              <div className="flex-1 space-y-2">
                <h3 className="text-lg font-semibold text-foreground hover:text-primary transition-colors duration-300">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-8 sm:p-12 text-center space-y-6 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-500 animate-fadeInUp">
          <h3 className="text-2xl sm:text-3xl font-bold">Ready to Explore Partnership?</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Let us understand your upcoming requirements and explore how SITCO can support your organization.
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground font-semibold rounded hover:opacity-90 hover:shadow-lg hover:shadow-primary/30 transition-all duration-300"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  )
}
