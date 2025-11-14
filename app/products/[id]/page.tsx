"use client"

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ShoppingBag, Plus, Check, ArrowLeft, MapPin } from 'lucide-react'
import products from '@/data/products.json'
import { formatPrice } from '@/lib/utils'
import { useCart } from '@/lib/cart-context'
import { useState } from 'react'

export default function ProductDetailPage() {
  const params = useParams()
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const product = products.find(p => p.id === Number(params.id))
  const relatedProducts = product 
    ? products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3)
    : []

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
        <Link href="/products">
          <Button>Back to Products</Button>
        </Link>
      </div>
    )
  }

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="wheat-pattern min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <Link href="/products">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Products
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <div className="relative aspect-square overflow-hidden rounded-lg bg-gradient-to-br from-mustard-50 to-orange-50 shadow-lg">
              <div className="absolute inset-0 flex items-center justify-center">
                <ShoppingBag className="h-32 w-32 text-mustard-200" />
              </div>
              <Badge className="absolute top-4 right-4 bg-mustard-500 text-lg px-4 py-2">
                Village Made
              </Badge>
            </div>
          </div>

          <div>
            <Badge variant="outline" className="mb-3">{product.category}</Badge>
            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold text-mustard-600">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                  <Badge className="bg-green-500">
                    Save {Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </Badge>
                </>
              )}
            </div>

            <p className="text-gray-700 text-lg mb-6">{product.description}</p>

            <Button 
              size="lg" 
              className="gradient-warm text-white text-lg px-8 mb-8 w-full sm:w-auto"
              onClick={handleAddToCart}
            >
              {added ? (
                <>
                  <Check className="h-5 w-5 mr-2" /> Added to Cart
                </>
              ) : (
                <>
                  <Plus className="h-5 w-5 mr-2" /> Add to Cart
                </>
              )}
            </Button>

            <Card className="mb-6">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-3">Ingredients / Contents</h3>
                <ul className="space-y-2">
                  {product.ingredients.map((ingredient, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-600" />
                      <span>{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-3">Benefits</h3>
                <ul className="space-y-2">
                  {product.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-mustard-600" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        <Card className="mb-16 bg-gradient-to-r from-mustard-50 to-orange-50 border-mustard-200">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-4">Meet the Artisan</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-12 h-12 rounded-full gradient-warm flex items-center justify-center text-white font-bold text-xl">
                    {product.artisan.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{product.artisan.name}</h3>
                    <p className="text-sm text-gray-600 flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {product.artisan.village}
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 mb-2">
                  <span className="font-semibold">Skill:</span> {product.artisan.skill}
                </p>
                <p className="text-gray-700 italic">{product.artisan.story}</p>
              </div>
              <div className="flex items-center justify-center">
                <div className="text-center p-6 bg-white rounded-lg shadow">
                  <p className="text-sm text-gray-600 mb-2">Your purchase directly supports</p>
                  <p className="text-2xl font-bold gradient-warm bg-clip-text text-transparent">
                    {product.artisan.name}
                  </p>
                  <p className="text-sm text-gray-600 mt-2">and her family</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold mb-6">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link key={relatedProduct.id} href={`/products/${relatedProduct.id}`}>
                  <Card className="group overflow-hidden hover:shadow-xl transition-all">
                    <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-mustard-50 to-orange-50">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <ShoppingBag className="h-20 w-20 text-mustard-200" />
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <Badge variant="outline" className="mb-2 text-xs">{relatedProduct.category}</Badge>
                      <h3 className="font-semibold mb-2 group-hover:text-mustard-600 transition-colors">
                        {relatedProduct.name}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-mustard-600">{formatPrice(relatedProduct.price)}</span>
                        {relatedProduct.originalPrice && (
                          <span className="text-sm text-gray-400 line-through">
                            {formatPrice(relatedProduct.originalPrice)}
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
