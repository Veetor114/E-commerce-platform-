import { Button } from './ui/button'
import { ImageWithFallback } from './figma/ImageWithFallback'

export function HeroSection() {
  return (
    <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1737389665155-9484d4da7c2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwY29va2luZyUyMGdhcyUyMGZsYW1lfGVufDF8fHx8MTc1OTQzMTI4Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Kitchen cooking with gas flame"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      
      <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl md:text-6xl mb-6 leading-tight">
            Premium Cooking Gas Solutions
          </h1>
          <p className="text-lg md:text-xl mb-8 text-white/90">
            Safe, reliable, and efficient gas solutions for your kitchen. Fast delivery and competitive prices guaranteed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-white text-black hover:bg-white/90">
              Shop Gas Cylinders
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black">
              Schedule Delivery
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}