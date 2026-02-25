import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Mail } from "lucide-react";

export function Newsletter() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-red-600 to-rose-600">
      <div className="container mx-auto">
        <Card className="max-w-3xl mx-auto bg-white/95 backdrop-blur border-none shadow-2xl">
          <div className="p-12 text-center space-y-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-4">
              <Mail className="h-8 w-8 text-red-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Stay Fresh with Us
            </h2>
            <p className="text-lg text-gray-600 max-w-xl mx-auto">
              Get weekly strawberry tips, seasonal recipes, and exclusive offers delivered straight to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1 h-12 text-base"
                required
              />
              <Button type="submit" size="lg" className="bg-red-600 hover:bg-red-700 text-white h-12 px-8">
                Subscribe
              </Button>
            </form>
            <p className="text-sm text-gray-500">
              Join 10,000+ strawberry lovers. Unsubscribe anytime.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}
