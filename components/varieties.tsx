import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const varieties = [
  {
    name: "Albion",
    image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=600&h=400&fit=crop",
    season: "Year-round",
    taste: "Sweet & Aromatic",
    description: "Known for its large size and exceptional sweetness. Perfect for fresh eating and desserts.",
    tags: ["Popular", "Sweet"],
  },
  {
    name: "Chandler",
    image: "https://images.unsplash.com/photo-1543158266-0066955047b1?w=600&h=400&fit=crop",
    season: "Spring",
    taste: "Balanced & Juicy",
    description: "A classic variety with bright red color and firm texture. Ideal for preserves and baking.",
    tags: ["Classic", "Versatile"],
  },
  {
    name: "Seascape",
    image: "https://images.unsplash.com/photo-1557800636-894a64c1696f?w=600&h=400&fit=crop",
    season: "Summer",
    taste: "Intensely Sweet",
    description: "Produces large, conical berries with excellent flavor. Great for fresh consumption.",
    tags: ["Premium", "Large"],
  },
  {
    name: "Camarosa",
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&h=400&fit=crop",
    season: "Winter-Spring",
    taste: "Rich & Tangy",
    description: "Firm texture with deep red color. Excellent for shipping and extended shelf life.",
    tags: ["Firm", "Flavorful"],
  },
  {
    name: "Everbearing",
    image: "https://images.unsplash.com/photo-1518635017498-87f514b751ba?w=600&h=400&fit=crop",
    season: "Multi-season",
    taste: "Consistently Sweet",
    description: "Produces fruit multiple times per season. Perfect for home gardens and continuous harvest.",
    tags: ["Home Garden", "Productive"],
  },
  {
    name: "Sweet Charlie",
    image: "https://images.unsplash.com/photo-1495570689269-d883b1224443?w=600&h=400&fit=crop",
    season: "Early Spring",
    taste: "Ultra Sweet",
    description: "Early season variety with exceptional sweetness. Highly aromatic and flavorful.",
    tags: ["Early", "Aromatic"],
  },
];

export function Varieties() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white to-rose-50">
      <div className="container mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Strawberry Varieties
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our collection of premium strawberry varieties, each with unique flavors and characteristics
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {varieties.map((variety) => (
            <Card key={variety.name} className="overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={variety.image}
                  alt={variety.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 flex gap-2">
                  {variety.tags.map((tag) => (
                    <Badge key={tag} className="bg-white/90 text-red-700 hover:bg-white">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900">{variety.name}</CardTitle>
                <div className="flex gap-3 text-sm">
                  <span className="text-red-600 font-semibold">🌱 {variety.season}</span>
                  <span className="text-gray-600">• {variety.taste}</span>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {variety.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
