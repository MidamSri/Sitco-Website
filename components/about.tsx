export default function About() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Manufacturing Facility Image */}
          <div className="relative h-80 sm:h-96 rounded-lg overflow-hidden">
            <img
              src="/photo1.jpeg"
              alt="Industrial radiator manufacturing facility"
              className="w-full h-full object-cover"
              width={800}
              height={600}
            />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div>
              <span className="inline-block text-primary text-sm font-semibold tracking-widest">
                ABOUT SITCO
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">
                Precision Manufacturing in Gujarat
              </h2>
            </div>

            <p className="text-base text-muted-foreground leading-relaxed">
              SITCO has recently set up a state-of-the-art manufacturing plant at Manjusar, Vadodara
              (Gujarat) dedicated to the production of Transformer Radiators and allied components.
            </p>

            <p className="text-base text-muted-foreground leading-relaxed">
              The plant is under commissioning and commercial production is scheduled to commence in the
              first week of February 2026. The facility is equipped with advanced machinery and quality
              control systems to deliver reliable, high-performance products meeting industry standards.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-semibold">Manjusar, Vadodara</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Launch</p>
                <p className="font-semibold">Feb 2026</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
