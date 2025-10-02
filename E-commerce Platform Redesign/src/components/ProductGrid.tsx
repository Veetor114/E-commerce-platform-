import { useState } from 'react'
import { Filter, SlidersHorizontal } from 'lucide-react'
import { Button } from './ui/button'
import { ProductCard, Product } from './ProductCard'
import { Badge } from './ui/badge'

interface ProductGridProps {
  onAddToCart: (product: Product) => void
}

// Mock product data
const products: Product[] = [
  {
    id: '1',
    name: '14.2kg LPG Cylinder',
    price: 45,
    originalPrice: 55,
    image: 'https://images.unsplash.com/photo-1758777151107-b4573745d6c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXMlMjBjeWxpbmRlciUyMGNvb2tpbmclMjBwcm9wYW5lfGVufDF8fHx8MTc1OTQzMTI3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Gas Cylinders',
    isSale: true
  },
  {
    id: '2',
    name: 'Safety Gas Regulator',
    price: 25,
    image: 'https://images.unsplash.com/photo-1700604430621-b7cb34f5bed3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXMlMjByZWd1bGF0b3IlMjB2YWx2ZSUyMHByb3BhbmV8ZW58MXx8fHwxNzU5NDMxMjgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Regulators',
    isNew: true
  },
  {
    id: '3',
    name: 'Portable Gas Burner',
    price: 35,
    image: 'https://images.unsplash.com/photo-1756332429357-4c73bf5b8e96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvdXRkb29yJTIwY2FtcGluZyUyMGdhcyUyMGJ1cm5lcnxlbnwxfHx8fDE3NTk0MzEyOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Accessories'
  },
  {
    id: '4',
    name: '5kg LPG Cylinder',
    price: 28,
    image: 'https://images.unsplash.com/photo-1758777151107-b4573745d6c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXMlMjBjeWxpbmRlciUyMGNvb2tpbmclMjBwcm9wYW5lfGVufDF8fHx8MTc1OTQzMTI3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Gas Cylinders',
    isNew: true
  },
  {
    id: '5',
    name: 'Gas Hose with Connectors',
    price: 15,
    originalPrice: 20,
    image: 'https://images.unsplash.com/photo-1700604430621-b7cb34f5bed3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXMlMjByZWd1bGF0b3IlMjB2YWx2ZSUyMHByb3BhbmV8ZW58MXx8fHwxNzU5NDMxMjgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Accessories',
    isSale: true
  },
  {
    id: '6',
    name: 'Double Burner Gas Stove',
    price: 89,
    image: 'https://images.unsplash.com/photo-1608100013573-cc210a4148dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXMlMjBzdG92ZSUyMGJ1cm5lciUyMGNvb2tpbmd8ZW58MXx8fHwxNzU5NDMxMjgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Stoves'
  }
]

const categories = ['All', 'Gas Cylinders', 'Regulators', 'Accessories', 'Stoves']
const sortOptions = ['Featured', 'Price: Low to High', 'Price: High to Low', 'Newest First']

export function ProductGrid({ onAddToCart }: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('Featured')

  const filteredProducts = products.filter(product => 
    selectedCategory === 'All' || product.category === selectedCategory
  )

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'Price: Low to High':
        return a.price - b.price
      case 'Price: High to Low':
        return b.price - a.price
      case 'Newest First':
        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)
      default:
        return 0
    }
  })

  return (
    <section className="container mx-auto px-4 py-20">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
        <div>
          <h2 className="text-3xl md:text-4xl mb-2">Featured Gas Products</h2>
          <p className="text-muted-foreground">
            Quality gas solutions for your home and business needs
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            Sort: {sortBy}
          </Button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((category) => (
          <Badge
            key={category}
            variant={selectedCategory === category ? "default" : "secondary"}
            className="cursor-pointer px-4 py-2 transition-colors"
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </Badge>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {sortedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-12">
        <Button size="lg" variant="outline">
          View All Gas Products
        </Button>
      </div>
    </section>
  )
}