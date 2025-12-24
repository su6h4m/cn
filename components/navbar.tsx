import Link from "next/link"
import { ShoppingBag } from "lucide-react"

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl font-serif font-bold text-primary">CrevaNut</span>
        </Link>

        <div className="hidden md:flex items-center space-x-6">
          <Link href="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Home
          </Link>
          <Link href="/#products" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Products
          </Link>
          <Link href="/#recipes" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Recipes
          </Link>
          <Link href="/#about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Our Story
          </Link>
        </div>

        <button className="p-2 hover:bg-accent rounded-lg transition-colors">
          <ShoppingBag className="h-5 w-5 text-primary" />
        </button>
      </div>
    </nav>
  )
}
