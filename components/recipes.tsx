import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Users, ChefHat } from "lucide-react";

const recipes = [
  {
    name: "Classic Strawberry Shortcake",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&h=400&fit=crop",
    time: "45 min",
    servings: "8",
    difficulty: "Easy",
    description: "Fluffy biscuits layered with fresh strawberries and whipped cream. A timeless summer dessert.",
    category: "Dessert",
  },
  {
    name: "Strawberry Smoothie Bowl",
    image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600&h=400&fit=crop",
    time: "10 min",
    servings: "2",
    difficulty: "Easy",
    description: "Thick and creamy smoothie bowl topped with fresh berries, granola, and coconut flakes.",
    category: "Breakfast",
  },
  {
    name: "Strawberry Spinach Salad",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop",
    time: "15 min",
    servings: "4",
    difficulty: "Easy",
    description: "Fresh spinach with sliced strawberries, candied pecans, and poppy seed dressing.",
    category: "Salad",
  },
  {
    name: "Strawberry Cheesecake",
    image: "https://images.unsplash.com/photo-1533134242858-4b2e99f25cdb?w=600&h=400&fit=crop",
    time: "6 hours",
    servings: "12",
    difficulty: "Medium",
    description: "Creamy cheesecake with graham cracker crust and fresh strawberry topping.",
    category: "Dessert",
  },
  {
    name: "Strawberry Jam",
    image: "https://images.unsplash.com/photo-1599029909951-c8605b8dc1c8?w=600&h=400&fit=crop",
    time: "1 hour",
    servings: "4 jars",
    difficulty: "Medium",
    description: "Homemade strawberry preserve perfect for toast, pastries, or gift-giving.",
    category: "Preserve",
  },
  {
    name: "Chocolate Covered Strawberries",
    image: "https://images.unsplash.com/photo-1625868424435-8e50458a80f6?w=600&h=400&fit=crop",
    time: "30 min",
    servings: "20",
    difficulty: "Easy",
    description: "Fresh strawberries dipped in rich dark or white chocolate. Perfect for special occasions.",
    category: "Dessert",
  },
];

const difficultyColors = {
  Easy: "bg-green-100 text-green-700",
  Medium: "bg-yellow-100 text-yellow-700",
};

export function Recipes() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Delicious Recipes
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From breakfast to dessert, discover amazing ways to enjoy strawberries
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe) => (
            <Card key={recipe.name} className="overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-red-600 text-white">
                    {recipe.category}
                  </Badge>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl text-gray-900">{recipe.name}</CardTitle>
                <div className="flex flex-wrap gap-3 text-sm">
                  <div className="flex items-center gap-1 text-gray-600">
                    <Clock className="h-4 w-4" />
                    {recipe.time}
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <Users className="h-4 w-4" />
                    {recipe.servings}
                  </div>
                  <Badge className={difficultyColors[recipe.difficulty as keyof typeof difficultyColors]}>
                    <ChefHat className="h-3 w-3 mr-1" />
                    {recipe.difficulty}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="text-base leading-relaxed">
                  {recipe.description}
                </CardDescription>
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                  View Recipe
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
