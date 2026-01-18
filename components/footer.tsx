export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-primary">SITCO</h3>
              <p className="text-sm text-muted-foreground">Transformer Radiators & Allied Components</p>
            </div>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>BLOCK NO:- 490, Plot No. 2, Behind Ashapura Weighbridge Manjusar, Vadodara</p>
              <p>Gujarat, India</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="text-muted-foreground hover:text-primary hover:translate-x-1 inline-block transition-all duration-300">
                  Home
                </a>
              </li>
              <li>
                <a href="#products" className="text-muted-foreground hover:text-primary hover:translate-x-1 inline-block transition-all duration-300">
                  Products
                </a>
              </li>
              <li>
                <a href="#capabilities" className="text-muted-foreground hover:text-primary hover:translate-x-1 inline-block transition-all duration-300">
                  Capabilities
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-primary hover:translate-x-1 inline-block transition-all duration-300">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h4 className="font-semibold">Products</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#products" className="text-muted-foreground hover:text-primary hover:translate-x-1 inline-block transition-all duration-300">
                  Standard Radiators
                </a>
              </li>
              <li>
                <a href="#products" className="text-muted-foreground hover:text-primary hover:translate-x-1 inline-block transition-all duration-300">
                  Finned Solutions
                </a>
              </li>
              <li>
                <a href="#products" className="text-muted-foreground hover:text-primary hover:translate-x-1 inline-block transition-all duration-300">
                  Custom Designs
                </a>
              </li>
              <li>
                <a href="#products" className="text-muted-foreground hover:text-primary hover:translate-x-1 inline-block transition-all duration-300">
                  Surface Treatments
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold">Contact</h4>
            <div className="text-sm space-y-2">
              <p className="text-muted-foreground">
                <span className="font-medium">Phone:</span>
                <br />
                +91 9889 199 753
              </p>
              <p className="text-muted-foreground">
                <span className="font-medium">Contact:</span>
                <br />
                Shatrughan Vishwakarma
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; 2026 SITCO. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary hover:translate-y-[-2px] inline-block transition-all duration-300">
              Privacy
            </a>
            <a href="#" className="hover:text-primary hover:translate-y-[-2px] inline-block transition-all duration-300">
              Terms
            </a>
            <a href="#" className="hover:text-primary hover:translate-y-[-2px] inline-block transition-all duration-300">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
