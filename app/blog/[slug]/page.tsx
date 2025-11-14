import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Calendar, Clock, ArrowLeft } from 'lucide-react'
import blogs from '@/data/blogs.json'

export default function BlogDetailPage({ params }: { params: { slug: string } }) {
  const blog = blogs.find(b => b.slug === params.slug)

  if (!blog) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Blog Post Not Found</h1>
        <Link href="/blog">
          <Button>Back to Blog</Button>
        </Link>
      </div>
    )
  }

  const relatedBlogs = blogs.filter(b => b.id !== blog.id).slice(0, 2)

  return (
    <div className="wheat-pattern min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <Link href="/blog">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Blog
          </Button>
        </Link>

        <article className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Badge className="mb-4">{blog.category}</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{blog.title}</h1>
            <div className="flex items-center gap-4 text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{new Date(blog.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{blog.readTime}</span>
              </div>
              <span>By {blog.author}</span>
            </div>
          </div>

          <div className="h-96 bg-gradient-to-br from-mustard-100 to-orange-100 rounded-lg mb-8"></div>

          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              {blog.excerpt}
            </p>
            <div className="text-gray-700 leading-relaxed whitespace-pre-line">
              {blog.content}
            </div>

            <Card className="my-8 bg-mustard-50 border-mustard-200">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2">About the Author</h3>
                <p className="text-gray-700">
                  {blog.author} is part of the Mera Pind Balle Balle team, dedicated to sharing stories 
                  of rural empowerment and celebrating the incredible work of our artisan community.
                </p>
              </CardContent>
            </Card>
          </div>

          {relatedBlogs.length > 0 && (
            <div className="mt-16">
              <h2 className="text-3xl font-bold mb-6">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedBlogs.map((relatedBlog) => (
                  <Link key={relatedBlog.id} href={`/blog/${relatedBlog.slug}`}>
                    <Card className="hover:shadow-lg transition-all">
                      <div className="h-48 bg-gradient-to-br from-mustard-100 to-orange-100"></div>
                      <CardContent className="p-6">
                        <Badge className="mb-2">{relatedBlog.category}</Badge>
                        <h3 className="font-semibold text-lg mb-2 hover:text-mustard-600 transition-colors">
                          {relatedBlog.title}
                        </h3>
                        <p className="text-gray-600 text-sm line-clamp-2">
                          {relatedBlog.excerpt}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </div>
    </div>
  )
}
