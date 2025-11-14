"use client"

import { useState } from 'react'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, ShoppingBag, Plus } from 'lucide-react'
import products from '@/data/products.json'
import { formatPrice } from '@/lib/utils'
import { useCart } from '@/lib/cart-context'

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [priceRange, setPriceRange] = useState<string>('All')
  const { addToCart } = useCart()

  const categories = ['All', 'Spiritual', 'Wellness', 'Food', 'Handicrafts']
  const priceRanges = [
    { label: 'All', min: 0, max: Infinity },
    { label: 'Under ₹200', min: 0, max: 200 },
    { label: '₹200 - ₹500', min: 200, max: 500 },
    { label: 'Above ₹500', min: 500, max: Infinity },
  ]

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    const range = priceRanges.find(r => r.label === priceRange) || priceRanges[0]
    const matchesPrice = product.price >= range.min && product.price < range.max
    return matchesCategory && matchesSearch && matchesPrice
  })

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    })
  }

  return (
    <div className="wheat-pattern min-h-screen">
      <div className="bg-gradient-to-r from-mustard-500 to-orange-600 text-white py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 sm:mb-4">Our Products</h1>
          <p className="text-base sm:text-lg md:text-xl text-white/90">Authentic handmade products from rural artisans</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-6 sm:mb-8 space-y-3 sm:space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 sm:h-5 w-4 sm:w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search products..."
              className="pl-10 text-sm sm:text-base py-2 sm:py-2.5"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category)}
                size="sm"
                className={`text-xs sm:text-sm ${selectedCategory === category ? 'gradient-warm text-white' : ''}`}
              >
                {category}
              </Button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {priceRanges.map((range) => (
              <Button
                key={range.label}
                variant={priceRange === range.label ? 'default' : 'outline'}
                size="sm"
                onClick={() => setPriceRange(range.label)}
                className={`text-xs sm:text-sm ${priceRange === range.label ? 'gradient-warm text-white' : ''}`}
              >
                {range.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <p className="text-xs sm:text-sm text-gray-600">
            Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="group overflow-hidden hover:shadow-xl transition-all">
              <Link href={`/products/${product.id}`}>
                <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-mustard-50 to-orange-50">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ShoppingBag className="h-16 sm:h-20 w-16 sm:w-20 text-mustard-200" />
                  </div>
                  <Badge className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-mustard-500 text-xs sm:text-sm">Village Made</Badge>
                </div>
              </Link>
              <CardContent className="p-3 sm:p-4">
                <Badge variant="outline" className="mb-2 text-xs">{product.category}</Badge>
                <Link href={`/products/${product.id}`}>
                  <h3 className="font-semibold text-sm sm:text-base mb-2 group-hover:text-mustard-600 transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                </Link>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-base sm:text-lg font-bold text-mustard-600">{formatPrice(product.price)}</span>
                  {product.originalPrice && (
                    <span className="text-xs sm:text-sm text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                  )}
                </div>
                <Button 
                  className="w-full gradient-warm text-white text-xs sm:text-sm py-2" 
                  size="sm"
                  onClick={() => handleAddToCart(product)}
                >
                  <Plus className="h-3 sm:h-4 w-3 sm:w-4 mr-1" /> Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-base sm:text-lg">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}
