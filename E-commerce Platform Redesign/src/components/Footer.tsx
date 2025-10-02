import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Separator } from './ui/separator'

export function Footer() {
  return (
    <footer className="bg-muted mt-20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4">GasHub</h2>
            <p className="text-muted-foreground mb-6 max-w-md">
              Your trusted partner for cooking gas solutions. Safe, reliable delivery 
              and competitive prices for homes and businesses.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Youtube className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-medium mb-4">Products</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Gas Cylinders</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Regulators</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Gas Stoves</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Accessories</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Bulk Orders</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-medium mb-4">Services</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Home Delivery</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Safety Guide</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Installation</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Support</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Track Delivery</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-medium mb-4">Stay Updated</h3>
            <p className="text-muted-foreground mb-4">
              Get updates on gas prices, delivery schedules and special offers.
            </p>
            <div className="space-y-3">
              <Input placeholder="Enter your email" />
              <Button className="w-full">Subscribe</Button>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; 2024 GasHub. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-foreground transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}