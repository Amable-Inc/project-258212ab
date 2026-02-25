import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-red-100 via-pink-50 to-rose-100 opacity-70" />
      <div className="container relative mx-auto px-4 py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-block rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-700">
              🍓 Farm Fresh Goodness
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900">
              Sweet, Juicy
              <span className="block text-red-600">Strawberries</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Discover the perfect blend of sweetness and nutrition. From our farms to your table, experience the finest strawberries nature has to offer.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white">
                Explore Varieties
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-red-600 text-red-600 hover:bg-red-50">
                View Recipes
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-red-200 rounded-full blur-3xl opacity-30" />
            <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-pink-200 rounded-full blur-3xl opacity-30" />
            <img
              src="https://images.unsplash.com/photo-1543158266-0066955047b1?w=800&h=800&fit=crop"
              alt="Fresh strawberries"
              className="relative rounded-2xl shadow-2xl w-full object-cover aspect-square"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
