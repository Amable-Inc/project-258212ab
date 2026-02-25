import { Separator } from "@/components/ui/separator";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              🍓 Strawberry Delights
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Your ultimate resource for everything strawberry - from growing tips to delicious recipes.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-red-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-red-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-red-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-red-400 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Learn</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-red-400 transition-colors">
                  Growing Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 transition-colors">
                  Varieties
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 transition-colors">
                  Health Benefits
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 transition-colors">
                  Seasonal Tips
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Recipes</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-red-400 transition-colors">
                  Desserts
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 transition-colors">
                  Breakfast
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 transition-colors">
                  Salads
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 transition-colors">
                  Preserves
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-red-400 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-400 transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-gray-700" />

        <div className="text-center text-gray-400 text-sm">
          <p>© {currentYear} Strawberry Delights. All rights reserved. Made with 🍓 and love.</p>
        </div>
      </div>
    </footer>
  );
}
