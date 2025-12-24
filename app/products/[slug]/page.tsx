import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { products, getProductBySlug } from "@/lib/products"
import { ExternalLink, CheckCircle2, ChefHat, Sparkles } from "lucide-react"
import Image from "next/image"

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }))
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const resolvedParams = await params
  const product = getProductBySlug(resolvedParams.slug)

  if (!product) {
    notFound()
  }

  const platformIcons = {
    amazon: "🛒",
    flipkart: "🛍️",
    meesho: "🏪",
  }

  const platformNames = {
    amazon: "Amazon",
    flipkart: "Flipkart",
    meesho: "Meesho",
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 py-12 bg-background">
        <div className="container mx-auto px-4">
          {/* Product Header */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted border border-primary/10">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                width={600}
                height={600}
                className="object-cover"
                priority
              />
            </div>

            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                  <Sparkles className="h-3 w-3" />
                  <span>Premium Quality</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-serif font-bold mb-2">{product.name}</h1>
                <p className="text-xl text-primary font-medium">{product.tagline}</p>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">{product.description}</p>

              <div className="flex flex-wrap gap-2">
                {product.nutritionHighlights.map((highlight, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="bg-secondary/20 text-secondary-foreground border-secondary/30"
                  >
                    {highlight}
                  </Badge>
                ))}
              </div>

              <Separator />

              <div>
                <h3 className="font-medium text-lg mb-4">Available On:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {product.marketplaceLinks.map((link) => (
                    <a
                      key={link.platform}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-primary/20 hover:border-primary hover:bg-primary/5 transition-all group"
                    >
                      <span className="text-xl">{platformIcons[link.platform]}</span>
                      <span className="font-medium text-foreground">{platformNames[link.platform]}</span>
                      <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Benefits Section */}
          <Card className="mb-12 border-primary/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl font-serif">
                <CheckCircle2 className="h-6 w-6 text-secondary" />
                Health Benefits
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid md:grid-cols-2 gap-4">
                {product.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Uses Section */}
          <Card className="mb-12 border-primary/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl font-serif">
                <Sparkles className="h-6 w-6 text-primary" />
                How to Use
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid md:grid-cols-2 gap-4">
                {product.uses.map((use, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold text-accent-foreground">{index + 1}</span>
                    </div>
                    <span className="text-muted-foreground leading-relaxed">{use}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Recipes Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-6">
              <ChefHat className="h-6 w-6 text-primary" />
              <h2 className="text-3xl font-serif font-bold">Try These Recipes</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {product.recipes.map((recipe, index) => (
                <Card key={index} className="border-primary/10">
                  <CardHeader>
                    <CardTitle className="text-xl font-serif">{recipe.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{recipe.description}</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2 text-foreground">Ingredients:</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        {recipe.ingredients.map((ingredient, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-primary">•</span>
                            <span>{ingredient}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2 text-foreground">Instructions:</h4>
                      <ol className="space-y-2 text-sm text-muted-foreground">
                        {recipe.instructions.map((instruction, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="font-medium text-primary flex-shrink-0">{i + 1}.</span>
                            <span className="leading-relaxed">{instruction}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
