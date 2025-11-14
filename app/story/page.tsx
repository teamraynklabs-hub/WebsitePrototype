import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MapPin, Heart } from 'lucide-react'
import products from '@/data/products.json'

export default function StoryPage() {
  const artisans = products.map(p => p.artisan).filter((artisan, index, self) =>
    index === self.findIndex(a => a.name === artisan.name)
  )

  return (
    <div className="wheat-pattern">
      <div className="bg-gradient-to-r from-mustard-500 to-orange-600 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">From Village to You</h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Every product has a story. Every artisan has a dream. Here are the women making it all possible.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="bg-gradient-to-br from-mustard-50 to-orange-50 border-none">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold mb-6 text-center">The Journey of a Handmade Product</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full gradient-warm flex items-center justify-center text-white font-bold">
                      1
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">The Village</h3>
                    <p className="text-gray-700">
                      In the heart of rural Punjab, where fields of wheat sway in the breeze, our artisans 
                      wake up each day with a purpose. These are not just products; they are pieces of 
                      their heritage, their skill, and their dreams.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full gradient-warm flex items-center justify-center text-white font-bold">
                      2
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">The Craft</h3>
                    <p className="text-gray-700">
                      With hands that have learned these skills through generations, our artisans pour love 
                      into every creation. Whether it is clay molding, embroidery, or organic farming, each 
                      technique is preserved and perfected.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full gradient-warm flex items-center justify-center text-white font-bold">
                      3
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">The Empowerment</h3>
                    <p className="text-gray-700">
                      Through fair compensation and direct market access, these women are not just artisans 
                      they are entrepreneurs. They send their children to school, improve their homes, 
                      and build a better future for their communities.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full gradient-warm flex items-center justify-center text-white font-bold">
                      4
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">To Your Home</h3>
                    <p className="text-gray-700">
                      When you purchase from Mera Pind, you are not just buying a product. You are supporting 
                      a family, preserving a tradition, and contributing to the vision of self-reliant villages.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-8 text-center">Meet Our Artisans</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            These incredible women are the heart and soul of Mera Pind. Each one brings unique skills, 
            dedication, and a story of transformation.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {artisans.map((artisan, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-all">
                <div className="h-48 bg-gradient-to-br from-mustard-100 to-orange-100 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full gradient-warm flex items-center justify-center text-white text-4xl font-bold">
                    {artisan.name.charAt(0)}
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold mb-2">{artisan.name}</h3>
                    <div className="flex items-center gap-1 text-gray-600 text-sm mb-2">
                      <MapPin className="h-4 w-4" />
                      <span>{artisan.village}</span>
                    </div>
                    <Badge className="bg-mustard-100 text-mustard-700 hover:bg-mustard-200">
                      {artisan.skill}
                    </Badge>
                  </div>
                  <p className="text-gray-700 text-sm italic leading-relaxed">
                    {artisan.story}
                  </p>
                  <div className="mt-4 pt-4 border-t flex items-center gap-2 text-mustard-600">
                    <Heart className="h-4 w-4" />
                    <span className="text-sm font-semibold">Supporting her family & community</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <Card className="bg-gradient-to-r from-mustard-500 to-orange-600 text-white border-none">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">
                Every Purchase Tells a Story
              </h2>
              <p className="text-xl text-white/90 mb-6">
                When you choose Mera Pind, you become part of a movement that celebrates tradition, 
                empowers women, and builds self-reliant villages across India.
              </p>
              <p className="text-lg italic">
                &ldquo;Now Every Village Will Be Self Reliant.&rdquo;
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
