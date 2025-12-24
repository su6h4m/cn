import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { products } from "@/lib/products"
import { ArrowRight, Sparkles, Leaf, Heart } from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-primary/10 via-background to-accent/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Sparkles className="h-4 w-4" />
              <span>Premium Quality Dry Fruits</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-serif font-bold text-balance leading-tight">
              Nature's Finest, <span className="text-primary">Delivered Fresh</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Experience the perfect blend of taste, nutrition, and quality with CrevaNut's handpicked selection of
              premium dry fruits and nuts.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Explore Products <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10 bg-transparent"
              >
                View Recipes
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Our Premium Collection</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Discover our carefully curated selection of the finest dry fruits and nuts from around the world
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <Card
                key={product.id}
                className="group overflow-hidden border-primary/10 hover:border-primary/30 hover:shadow-lg transition-all"
              >
                <CardContent className="p-0">
                  <div className="relative aspect-square overflow-hidden bg-muted">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={400}
                      height={400}
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div>
                      <h3 className="font-serif font-bold text-xl mb-1">{product.name}</h3>
                      <p className="text-sm text-primary">{product.tagline}</p>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">{product.description}</p>
                    <Link href={`/products/${product.slug}`}>
                      <Button variant="ghost" className="w-full text-primary hover:bg-primary/10 mt-2">
                        Learn More <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">The CrevaNut Story</h2>
              <p className="text-muted-foreground leading-relaxed">Where tradition meets quality in every bite</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center p-6 border-primary/10">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                  <Leaf className="h-6 w-6" />
                </div>
                <h3 className="font-serif font-bold text-lg mb-2">Natural & Pure</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  No artificial additives or preservatives, just nature's goodness
                </p>
              </Card>

              <Card className="text-center p-6 border-primary/10">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                  <Heart className="h-6 w-6" />
                </div>
                <h3 className="font-serif font-bold text-lg mb-2">Health First</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Carefully selected for maximum nutritional benefits
                </p>
              </Card>

              <Card className="text-center p-6 border-primary/10">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h3 className="font-serif font-bold text-lg mb-2">Premium Quality</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Handpicked and quality-tested for perfection
                </p>
              </Card>
            </div>

            <div className="mt-12 text-center">
              <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
                At CrevaNut, we believe that the best things in life come from nature. Our journey began with a simple
                mission: to bring you the finest dry fruits and nuts, sourced directly from trusted farmers and
                delivered fresh to your doorstep. Every product is a testament to our commitment to quality, health, and
                sustainability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recipes Teaser */}
      <section id="recipes" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Culinary Inspiration</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Discover delicious recipes and creative ways to incorporate our premium dry fruits into your daily meals
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="overflow-hidden border-primary/10 hover:shadow-lg transition-all">
              <CardContent className="p-0">
                <div className="relative aspect-video bg-muted">
                  <Image
                    src="/healthy-energy-balls-recipe.jpg"
                    alt="Energy Balls Recipe"
                    width={500}
                    height={300}
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif font-bold text-xl mb-2">Energy Balls & Bars</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Quick, nutritious snacks perfect for busy lifestyles
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-primary/10 hover:shadow-lg transition-all">
              <CardContent className="p-0">
                <div className="relative aspect-video bg-muted">
                  <Image
                    src="/smoothie-bowl-with-nuts.jpg"
                    alt="Smoothie Bowls"
                    width={500}
                    height={300}
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif font-bold text-xl mb-2">Smoothie Bowls</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Start your day with a nutritious and delicious breakfast
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
