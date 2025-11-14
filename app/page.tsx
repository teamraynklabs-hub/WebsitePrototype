import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Heart, Users, Sparkles, ShoppingBag } from 'lucide-react'
import products from '@/data/products.json'
import testimonials from '@/data/testimonials.json'
import { formatPrice } from '@/lib/utils'

export default function HomePage() {
  const featuredProducts = products.filter(p => p.featured).slice(0, 4)
  const categories = [
    { name: 'Spiritual', icon: '🪔', color: 'bg-orange-100 text-orange-700' },
    { name: 'Wellness', icon: '🌿', color: 'bg-green-100 text-green-700' },
    { name: 'Food', icon: '🍯', color: 'bg-yellow-100 text-yellow-700' },
    { name: 'Handicrafts', icon: '🧵', color: 'bg-purple-100 text-purple-700' },
  ]

  return (
    <div className="wheat-pattern">
      <section className="relative overflow-hidden bg-gradient-to-br from-mustard-400 via-mustard-500 to-orange-600 text-white">
        <div className="absolute inset-0">
          {/* Photo background from public/hero-photo.jpg (place your image at /public/hero-photo.jpg) */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/hero-photo.jpg')" }}
          />

          {/* Warm mustard/orange overlay to blend with the photo - adjust opacity as needed */}
          <div className="absolute inset-0 bg-gradient-to-br from-mustard-400 via-mustard-500 to-orange-600 opacity-70 mix-blend-multiply" />
        </div>
        
        <div className="container relative mx-auto px-4 py-16 sm:py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-3 sm:mb-4 bg-white/20 text-white border-white/30 hover:bg-white/30 text-xs sm:text-sm">
              ✨ Empowering Rural India
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 animate-fade-in leading-tight">
              Empowering Rural Women, One Handmade Product At A Time.
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-3 sm:mb-4 text-mustard-50">
              Now Every Village Will Be Self Reliant.
            </p>
            <p className="text-sm sm:text-base md:text-lg mb-6 sm:mb-8 text-white/90">
              Discover authentic handmade products crafted with love by skilled artisans from the heart of rural Punjab.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link href="/products">
                <Button size="sm" sm-size="lg" className="w-full sm:w-auto bg-white text-mustard-700 hover:bg-mustard-50 font-semibold px-6 sm:px-8 py-2 sm:py-3">
                  Explore Products <ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5" />
                </Button>
              </Link>
              <Link href="/story">
                <Button size="sm" sm-size="lg" className="w-full sm:w-auto bg-transparent border-2 border-white text-white hover:bg-white/10 font-semibold px-6 sm:px-8 py-2 sm:py-3">
                  Read Our Story
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-mustard-50 to-white">
            <CardContent className="p-4 sm:p-6 text-center">
              <div className="w-14 sm:w-16 h-14 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-full gradient-warm flex items-center justify-center">
                <Heart className="h-6 sm:h-8 w-6 sm:w-8 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2">Pride</h3>
              <p className="text-sm sm:text-base text-gray-600">Authentic products made with traditional craftsmanship</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-orange-50 to-white">
            <CardContent className="p-4 sm:p-6 text-center">
              <div className="w-14 sm:w-16 h-14 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-full gradient-warm flex items-center justify-center">
                <Users className="h-6 sm:h-8 w-6 sm:w-8 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2">Empowerment</h3>
              <p className="text-sm sm:text-base text-gray-600">Supporting rural women to become self-reliant</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-yellow-50 to-white">
            <CardContent className="p-4 sm:p-6 text-center">
              <div className="w-14 sm:w-16 h-14 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-full gradient-warm flex items-center justify-center">
                <Sparkles className="h-6 sm:h-8 w-6 sm:w-8 text-white" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2">Authenticity</h3>
              <p className="text-sm sm:text-base text-gray-600">100% genuine handmade products from villages</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 sm:py-16">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Shop by Category</h2>
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
            Explore our collection of authentic products across different categories
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((category) => (
            <Link key={category.name} href={`/products?category=${category.name}`}>
              <Card className="border-2 hover:border-mustard-500 transition-all hover:shadow-lg cursor-pointer h-full">
                <CardContent className="p-4 sm:p-6 text-center">
                  <div className={`w-12 sm:w-16 h-12 sm:h-16 mx-auto mb-2 sm:mb-3 rounded-full ${category.color} flex items-center justify-center text-2xl sm:text-3xl`}>
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-sm sm:text-lg">{category.name}</h3>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 sm:py-16">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Featured Products</h2>
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
            Handpicked selection of our best-selling authentic products
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {featuredProducts.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`}>
              <Card className="group overflow-hidden hover:shadow-xl transition-all">
                <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-mustard-50 to-orange-50">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ShoppingBag className="h-20 w-20 text-mustard-200" />
                  </div>
                  <Badge className="absolute top-3 right-3 bg-mustard-500">Village Made</Badge>
                </div>
                <CardContent className="p-4">
                  <Badge variant="outline" className="mb-2 text-xs">{product.category}</Badge>
                  <h3 className="font-semibold mb-2 group-hover:text-mustard-600 transition-colors">{product.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-mustard-600">{formatPrice(product.price)}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center mt-6 sm:mt-8">
          <Link href="/products">
            <Button size="lg" className="gradient-warm text-white">
              View All Products <ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5" />
            </Button>
          </Link>
        </div>
      </section>

      <section className="bg-gradient-to-br from-mustard-50 to-orange-50 py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">What Our Customers Say</h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
              Hear from people who support rural empowerment through their purchases
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="bg-white">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center mb-3 sm:mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-mustard-400 text-lg">★</span>
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 italic">&ldquo;{testimonial.text}&rdquo;</p>
                  <div>
                    <p className="font-semibold text-xs sm:text-sm">{testimonial.name}</p>
                    <p className="text-xs text-gray-500">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 sm:py-16">
        <Card className="bg-gradient-to-r from-mustard-500 to-orange-600 text-white border-none">
          <CardContent className="p-6 sm:p-8 md:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
              Join the Movement
            </h2>
            <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 text-white/90">
              Every purchase empowers a rural woman artisan. Be part of the change.
            </p>
            <Link href="/products">
              <Button size="lg" className="bg-white text-mustard-700 hover:bg-mustard-50 font-semibold px-6 sm:px-8">
                Start Shopping <ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
