import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { generateSEO } from "@/lib/seo"
import { ArrowLeft, Calendar, User, Clock } from "@/components/icons"
import Link from "next/link"
import Image from "next/image"

// Mock blog data - in production this would come from your database
const blogPosts = {
  "renewable-energy-trends-2024": {
    title: "Renewable Energy Trends Shaping 2024",
    content: `
      <p>The renewable energy sector continues to evolve rapidly, with 2024 marking a pivotal year for sustainable energy adoption across industries. As businesses increasingly prioritize environmental responsibility and cost efficiency, understanding the latest trends becomes crucial for strategic planning.</p>
      
      <h2>Solar Power Dominance</h2>
      <p>Solar energy has emerged as the most cost-effective renewable source, with installation costs dropping by 40% over the past five years. Commercial solar installations are projected to grow by 25% in 2024, driven by improved technology and favorable government incentives.</p>
      
      <h2>Energy Storage Revolution</h2>
      <p>Battery storage technology is revolutionizing how businesses manage renewable energy. Advanced lithium-ion systems now offer 15-20 year lifespans with minimal degradation, making them viable for long-term energy strategies.</p>
      
      <h2>Corporate Power Purchase Agreements (PPAs)</h2>
      <p>More companies are entering into direct renewable energy contracts, bypassing traditional utility models. PPAs offer price stability and demonstrate corporate commitment to sustainability goals.</p>
    `,
    author: "Dr. Rajesh Sharma",
    date: "2024-01-15",
    readTime: "8 min read",
    image: "/renewable-energy-solar-panels.png",
  },
  "energy-procurement-strategies": {
    title: "Strategic Energy Procurement for Modern Businesses",
    content: `
      <p>Effective energy procurement goes beyond simply securing the lowest rates. It requires a comprehensive understanding of market dynamics, risk management, and long-term business objectives.</p>
      
      <h2>Market Analysis and Timing</h2>
      <p>Energy markets are volatile, influenced by weather patterns, geopolitical events, and regulatory changes. Successful procurement strategies involve continuous market monitoring and strategic timing of contract negotiations.</p>
      
      <h2>Risk Management Frameworks</h2>
      <p>Businesses must balance price stability with flexibility. Hybrid procurement strategies combining fixed-rate contracts with market-indexed components can optimize both cost and risk exposure.</p>
    `,
    author: "Priya Sharma",
    date: "2024-01-10",
    readTime: "6 min read",
    image: "/placeholder-lstbz.png",
  },
}

export async function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({
    slug: slug,
  }))
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const post = blogPosts[params.slug as keyof typeof blogPosts]

  if (!post) {
    return generateSEO({
      title: "Blog Post Not Found",
      description: "The requested blog post could not be found.",
    })
  }

  return generateSEO({
    title: post.title,
    description: post.content.substring(0, 160).replace(/<[^>]*>/g, ""),
  });
}

export default async function BlogPost(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const post = blogPosts[params.slug as keyof typeof blogPosts]

  if (!post) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Post Not Found</h1>
            <p className="text-gray-600 mb-8">The blog post you're looking for doesn't exist.</p>
            <Link href="/blog" className="btn-primary">
              Back to Blog
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8 lg:py-16">
        <nav className="mb-8">
          <Link href="/blog" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>
        </nav>

        <article className="max-w-4xl mx-auto">
          <header className="mb-12">
            <div className="mb-6">
              <Image
                src={post.image || "/placeholder.svg"}
                alt={post.title}
                width={800}
                height={400}
                className="w-full h-64 lg:h-96 object-cover rounded-xl"
              />
            </div>

            <h1 className="text-3xl lg:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">{post.title}</h1>

            <div className="flex flex-wrap items-center gap-6 text-gray-600 text-sm lg:text-base">
              <div className="flex items-center">
                <User className="w-4 h-4 mr-2" />
                {post.author}
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2" />
                {post.readTime}
              </div>
            </div>
          </header>

          <div
            className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-gray-900 prose-p:text-gray-700 prose-p:leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="mt-16 p-8 bg-primary/5 rounded-xl border border-primary/10">
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">
              Ready to Transform Your Energy Strategy?
            </h3>
            <p className="text-gray-700 mb-6">
              Get expert guidance on implementing these energy solutions for your business.
            </p>
            <Link href="/contact" className="btn-primary">
              Schedule a Consultation
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
