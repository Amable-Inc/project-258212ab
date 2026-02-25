import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, Heart, Users, Sparkles } from "lucide-react";
import { Footer } from "@/components/footer";

const values = [
  {
    icon: Leaf,
    title: "Sustainability",
    description: "We're committed to eco-friendly farming practices that protect our planet for future generations.",
  },
  {
    icon: Heart,
    title: "Quality First",
    description: "Every strawberry is hand-picked at peak ripeness to ensure maximum flavor and nutrition.",
  },
  {
    icon: Users,
    title: "Community",
    description: "Supporting local farmers and building relationships with strawberry lovers worldwide.",
  },
  {
    icon: Sparkles,
    title: "Innovation",
    description: "Constantly exploring new varieties and techniques to bring you the best strawberries.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-50 to-white">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto space-y-16">
          <div className="text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
              About Strawberry Delights
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Passionate about strawberries since 1995, we've dedicated our lives to sharing the joy of these magnificent berries with the world.
            </p>
          </div>

          <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1518635017498-87f514b751ba?w=1200&h=600&fit=crop"
              alt="Strawberry farm"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Story</h2>
            <p className="text-gray-600 leading-relaxed">
              What began as a small family farm has grown into a thriving community of strawberry enthusiasts. For nearly three decades, we've been perfecting our craft, experimenting with different varieties, and sharing our knowledge with fellow strawberry lovers.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our mission is simple: to celebrate the strawberry in all its glory. From the moment a tiny seed is planted to the joy of biting into a perfectly ripe berry, we're here to guide you through every step of the journey.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Values</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <Card key={value.title} className="border-none shadow-lg">
                    <CardHeader>
                      <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-3">
                        <Icon className="h-6 w-6 text-red-600" />
                      </div>
                      <CardTitle className="text-xl">{value.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        {value.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
