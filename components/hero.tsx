export default function Hero() {
  return (
    <section
      id="home"
      className="relative py-20 sm:py-28 lg:py-36 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-card to-background"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6 animate-slideInLeft">
            <div className="inline-block">
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full hover:bg-primary/20 transition-colors duration-300">
                Manufacturing Excellence
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
              High-Performance Transformer Radiators
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg">
              Built in Vadodara. State-of-the-art manufacturing for transformer radiators and allied components.
            </p>

            {/* Highlight Banner */}
            <div className="bg-primary/10 border border-primary/20 rounded p-4 my-6 hover:border-primary/40 transition-colors duration-300">
              <p className="text-sm font-semibold text-accent">
                Commercial production starting — 1st week of February 2026
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#contact"
                className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded hover:opacity-90 hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 text-center"
              >
                Request a Quote
              </a>
              <a
                href="#capabilities"
                className="px-8 py-3 bg-card border border-primary/30 text-foreground font-semibold rounded hover:border-primary/60 hover:bg-card/80 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 text-center"
              >
                Technical Discussion
              </a>
            </div>
          </div>

          {/* Visual Placeholder - Industrial Pattern */}
          <div className="relative h-96 sm:h-[500px] rounded-lg overflow-hidden group animate-slideInRight hover:shadow-lg hover:shadow-primary/10 transition-shadow duration-500">
            <img
              src="/photo2.jpeg"
              alt="Industrial radiator manufacturing facility"
              className="w-full h-full object-cover"
              width={800}
              height={600}
            />
            {/* Subtle grid pattern */}
            <div className="absolute inset-0 opacity-5">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    'linear-gradient(0deg, transparent 24%, rgba(100, 150, 255, .05) 25%, rgba(100, 150, 255, .05) 26%, transparent 27%, transparent 74%, rgba(100, 150, 255, .05) 75%, rgba(100, 150, 255, .05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(100, 150, 255, .05) 25%, rgba(100, 150, 255, .05) 26%, transparent 27%, transparent 74%, rgba(100, 150, 255, .05) 75%, rgba(100, 150, 255, .05) 76%, transparent 77%, transparent)',
                  backgroundSize: '50px 50px',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
