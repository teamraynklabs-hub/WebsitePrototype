import { Card, CardContent } from '@/components/ui/card'
import { Heart, Users, Sparkles, TrendingUp } from 'lucide-react'

export default function AboutPage() {
  const stats = [
    { label: 'Women Artisans', value: '500+', icon: Users },
    { label: 'Villages Reached', value: '50+', icon: Sparkles },
    { label: 'Products Sold', value: '10,000+', icon: TrendingUp },
    { label: 'Lives Impacted', value: '2,000+', icon: Heart },
  ]

  const timeline = [
    { year: '2020', title: 'Foundation', description: 'Started with 10 women artisans in one village' },
    { year: '2021', title: 'Growth', description: 'Expanded to 20 villages across Punjab' },
    { year: '2022', title: 'Recognition', description: 'Won National Award for Rural Empowerment' },
    { year: '2023', title: 'Scale', description: 'Reached 500+ artisans and 50+ villages' },
    { year: '2024', title: 'Future', description: 'Goal: Every village self-reliant' },
  ]

  return (
    <div className="wheat-pattern">
      <div className="bg-gradient-to-r from-mustard-500 to-orange-600 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Mera Pind बल्ले बल्ले</h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Empowering rural women through authentic handmade products
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6 text-center">Our Mission</h2>
            <Card className="bg-gradient-to-br from-mustard-50 to-orange-50 border-none">
              <CardContent className="p-8">
                <p className="text-2xl font-bold text-center mb-4 gradient-warm bg-clip-text text-transparent">
                  Pride. Empowerment. Authenticity.
                </p>
                <p className="text-lg text-gray-700 text-center">
                  We believe that every village has the potential to be self-reliant. Through our platform, 
                  we connect skilled rural women artisans directly with conscious consumers who value 
                  authenticity and traditional craftsmanship.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Our Impact</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <Card key={stat.label} className="text-center">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-full gradient-warm flex items-center justify-center">
                      <stat.icon className="h-6 w-6 text-white" />
                    </div>
                    <p className="text-3xl font-bold text-mustard-600 mb-1">{stat.value}</p>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Our Journey</h2>
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-mustard-200 to-orange-200"></div>
              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div key={item.year} className={`flex items-center gap-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                    <div className={`flex-1 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                      <Card>
                        <CardContent className="p-6">
                          <p className="text-2xl font-bold text-mustard-600 mb-2">{item.year}</p>
                          <p className="font-semibold text-lg mb-1">{item.title}</p>
                          <p className="text-gray-600">{item.description}</p>
                        </CardContent>
                      </Card>
                    </div>
                    <div className="w-4 h-4 rounded-full gradient-warm border-4 border-white shadow-lg z-10"></div>
                    <div className="flex-1"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-8 text-center">What Makes Us Different</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 mb-4 rounded-full bg-mustard-100 flex items-center justify-center">
                    <Heart className="h-6 w-6 text-mustard-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">100% Authentic</h3>
                  <p className="text-gray-600 text-sm">
                    Every product is genuinely handmade by rural artisans using traditional methods
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 mb-4 rounded-full bg-orange-100 flex items-center justify-center">
                    <Users className="h-6 w-6 text-orange-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Direct Impact</h3>
                  <p className="text-gray-600 text-sm">
                    Your purchase directly supports the artisan and her family without middlemen
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="w-12 h-12 mb-4 rounded-full bg-yellow-100 flex items-center justify-center">
                    <Sparkles className="h-6 w-6 text-yellow-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Quality Assured</h3>
                  <p className="text-gray-600 text-sm">
                    Each product is carefully inspected to meet our high-quality standards
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
