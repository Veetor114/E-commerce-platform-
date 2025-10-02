import { Button } from './ui/button'
import { ImageWithFallback } from './figma/ImageWithFallback'

const categories = [
  {
    id: 'cylinders',
    name: 'Gas Cylinders',
    image: 'https://images.unsplash.com/photo-1758777151107-b4573745d6c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXMlMjBjeWxpbmRlciUyMGNvb2tpbmclMjBwcm9wYW5lfGVufDF8fHx8MTc1OTQzMTI3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Premium LPG cylinders for all your cooking needs'
  },
  {
    id: 'regulators',
    name: 'Regulators & Valves',
    image: 'https://images.unsplash.com/photo-1700604430621-b7cb34f5bed3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXMlMjByZWd1bGF0b3IlMjB2YWx2ZSUyMHByb3BhbmV8ZW58MXx8fHwxNzU5NDMxMjgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Safety regulators and control valves'
  },
  {
    id: 'accessories',
    name: 'Gas Accessories',
    image: 'https://images.unsplash.com/photo-1756332429357-4c73bf5b8e96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwY2FtcGluZyUyMGdhcyUyMGJ1cm5lcnxlbnwxfHx8fDE3NTk0MzEyOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Portable burners, hoses, and safety equipment'
  }
]

export function CategorySection() {
  return (
    <section className="container mx-auto px-4 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl mb-4">Gas Products & Accessories</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Everything you need for safe and efficient cooking with gas
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {categories.map((category) => (
          <div key={category.id} className="group relative overflow-hidden rounded-lg">
            <div className="aspect-[4/5] overflow-hidden">
              <ImageWithFallback
                src={category.image}
                alt={category.name}
                className="h-full w-full object-cover transition-transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
            </div>
            
            <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
              <h3 className="text-2xl mb-2">{category.name}</h3>
              <p className="mb-4 text-white/90">{category.description}</p>
              <Button 
                variant="secondary" 
                className="w-fit bg-white/90 text-black hover:bg-white backdrop-blur-sm"
              >
                Browse {category.name}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}