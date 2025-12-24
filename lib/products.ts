export interface MarketplaceLink {
  platform: "amazon" | "flipkart" | "meesho"
  url: string
}

export interface Recipe {
  name: string
  description: string
  ingredients: string[]
  instructions: string[]
}

export interface Product {
  id: string
  name: string
  slug: string
  tagline: string
  description: string
  image: string
  benefits: string[]
  uses: string[]
  marketplaceLinks: MarketplaceLink[]
  recipes: Recipe[]
  nutritionHighlights: string[]
}

export const products: Product[] = [
  {
    id: "1",
    name: "Premium Almonds",
    slug: "premium-almonds",
    tagline: "Nature's Brain Food",
    description:
      "Handpicked California almonds, rich in vitamin E, healthy fats, and fiber. Perfect for snacking or adding to your favorite recipes.",
    image: "/premium-almonds-in-wooden-bowl.jpg",
    benefits: [
      "Rich in Vitamin E and antioxidants",
      "Supports heart health",
      "Helps manage blood sugar levels",
      "Promotes healthy skin and hair",
      "Excellent source of plant-based protein",
    ],
    uses: [
      "Healthy snacking throughout the day",
      "Add to breakfast cereals and oatmeal",
      "Blend into smoothies for extra nutrition",
      "Chop and sprinkle on salads",
      "Use in baking cakes and cookies",
    ],
    marketplaceLinks: [
      { platform: "amazon", url: "https://amazon.in/crevanut-almonds" },
      { platform: "flipkart", url: "https://flipkart.com/crevanut-almonds" },
      { platform: "meesho", url: "https://meesho.com/crevanut-almonds" },
    ],
    recipes: [
      {
        name: "Almond Energy Balls",
        description: "Quick and healthy no-bake energy snacks",
        ingredients: ["1 cup almonds", "1/2 cup dates", "2 tbsp honey", "1 tbsp cocoa powder", "Pinch of salt"],
        instructions: [
          "Pulse almonds in food processor until coarsely ground",
          "Add dates, honey, cocoa powder, and salt",
          "Process until mixture sticks together",
          "Roll into small balls and refrigerate for 30 minutes",
          "Store in an airtight container",
        ],
      },
      {
        name: "Almond Butter Smoothie",
        description: "Creamy and nutritious breakfast smoothie",
        ingredients: ["1/4 cup almonds", "1 banana", "1 cup milk", "1 tbsp honey", "1/2 tsp cinnamon"],
        instructions: [
          "Soak almonds in water for 2 hours",
          "Drain and add to blender with remaining ingredients",
          "Blend until smooth and creamy",
          "Pour into glass and enjoy immediately",
        ],
      },
    ],
    nutritionHighlights: ["6g Protein per serving", "Rich in Healthy Fats", "High in Fiber"],
  },
  {
    id: "2",
    name: "Jumbo Cashews",
    slug: "jumbo-cashews",
    tagline: "Creamy Delights",
    description:
      "Extra-large, buttery cashews sourced from the finest farms. Naturally sweet and incredibly versatile.",
    image: "/jumbo-cashews-in-ceramic-bowl.jpg",
    benefits: [
      "Good source of copper and magnesium",
      "Supports bone health",
      "Rich in heart-healthy monounsaturated fats",
      "May help with weight management",
      "Contains immune-boosting zinc",
    ],
    uses: [
      "Perfect for guilt-free snacking",
      "Grind into cashew butter",
      "Add to stir-fries and curries",
      "Make creamy vegan sauces",
      "Top desserts and ice cream",
    ],
    marketplaceLinks: [
      { platform: "amazon", url: "https://amazon.in/crevanut-cashews" },
      { platform: "flipkart", url: "https://flipkart.com/crevanut-cashews" },
      { platform: "meesho", url: "https://meesho.com/crevanut-cashews" },
    ],
    recipes: [
      {
        name: "Cashew Cream Pasta",
        description: "Vegan creamy pasta sauce",
        ingredients: [
          "1 cup cashews",
          "2 cups water",
          "2 cloves garlic",
          "2 tbsp nutritional yeast",
          "Salt and pepper",
        ],
        instructions: [
          "Soak cashews in hot water for 30 minutes",
          "Drain and blend with fresh water, garlic, and yeast",
          "Heat in pan and season to taste",
          "Toss with cooked pasta",
          "Garnish with fresh herbs",
        ],
      },
    ],
    nutritionHighlights: ["5g Protein per serving", "Rich in Minerals", "Natural Sweetness"],
  },
  {
    id: "3",
    name: "Walnut Halves",
    slug: "walnut-halves",
    tagline: "Omega-3 Powerhouse",
    description: "Premium walnut halves packed with omega-3 fatty acids. Known for their brain-boosting properties.",
    image: "/walnut-halves-on-wooden-surface.jpg",
    benefits: [
      "Excellent source of Omega-3 fatty acids",
      "Supports brain function and memory",
      "Anti-inflammatory properties",
      "Promotes gut health",
      "May improve heart health",
    ],
    uses: [
      "Add crunch to salads",
      "Mix into baked goods",
      "Top yogurt and oatmeal",
      "Make walnut pesto",
      "Enjoy as a healthy snack",
    ],
    marketplaceLinks: [
      { platform: "amazon", url: "https://amazon.in/crevanut-walnuts" },
      { platform: "flipkart", url: "https://flipkart.com/crevanut-walnuts" },
      { platform: "meesho", url: "https://meesho.com/crevanut-walnuts" },
    ],
    recipes: [
      {
        name: "Walnut Date Energy Bars",
        description: "Homemade nutritious snack bars",
        ingredients: ["2 cups walnuts", "1 cup dates", "1/4 cup honey", "1/2 cup oats", "1 tsp vanilla"],
        instructions: [
          "Toast walnuts lightly and let cool",
          "Blend dates until paste forms",
          "Mix all ingredients together",
          "Press into lined baking pan",
          "Refrigerate for 2 hours and cut into bars",
        ],
      },
    ],
    nutritionHighlights: ["High in Omega-3", "4g Protein per serving", "Brain Health Support"],
  },
  {
    id: "4",
    name: "Roasted Pistachios",
    slug: "roasted-pistachios",
    tagline: "The Happy Nut",
    description: "Lightly salted roasted pistachios. A delightful snack that's as fun to eat as it is nutritious.",
    image: "/roasted-pistachios-in-shell.jpg",
    benefits: [
      "Rich in protein and fiber",
      "Contains lutein for eye health",
      "May help lower cholesterol",
      "Good source of B vitamins",
      "Supports healthy blood pressure",
    ],
    uses: [
      "Enjoy straight from the shell",
      "Chop and add to desserts",
      "Mix into trail mixes",
      "Garnish rice dishes",
      "Make pistachio butter",
    ],
    marketplaceLinks: [
      { platform: "amazon", url: "https://amazon.in/crevanut-pistachios" },
      { platform: "flipkart", url: "https://flipkart.com/crevanut-pistachios" },
      { platform: "meesho", url: "https://meesho.com/crevanut-pistachios" },
    ],
    recipes: [
      {
        name: "Pistachio Ice Cream",
        description: "Creamy homemade pistachio gelato",
        ingredients: ["1 cup pistachios", "2 cups heavy cream", "1 cup milk", "3/4 cup sugar", "4 egg yolks"],
        instructions: [
          "Blend pistachios with milk until smooth",
          "Heat cream and pistachio mixture",
          "Whisk egg yolks with sugar",
          "Temper eggs with hot cream mixture",
          "Chill and churn in ice cream maker",
        ],
      },
    ],
    nutritionHighlights: ["6g Protein per serving", "Eye Health Support", "Rich in Antioxidants"],
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}
