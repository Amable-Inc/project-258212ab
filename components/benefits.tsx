import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Sparkles, Shield, Zap } from "lucide-react";

const benefits = [
  {
    icon: Heart,
    title: "Heart Healthy",
    description: "Rich in antioxidants and flavonoids that support cardiovascular health and reduce inflammation.",
    color: "text-red-600",
    bgColor: "bg-red-100",
  },
  {
    icon: Sparkles,
    title: "Skin Glow",
    description: "Packed with vitamin C and ellagic acid that promote collagen production and protect against UV damage.",
    color: "text-pink-600",
    bgColor: "bg-pink-100",
  },
  {
    icon: Shield,
    title: "Immune Boost",
    description: "High vitamin C content strengthens your immune system and helps fight off common illnesses.",
    color: "text-rose-600",
    bgColor: "bg-rose-100",
  },
  {
    icon: Zap,
    title: "Energy Source",
    description: "Natural sugars and fiber provide sustained energy without the crash of processed foods.",
    color: "text-red-700",
    bgColor: "bg-red-50",
  },
];

export function Benefits() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Why Choose Strawberries?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Nature's perfect superfood, packed with incredible health benefits
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <Card key={benefit.title} className="border-none shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className={`w-14 h-14 rounded-full ${benefit.bgColor} flex items-center justify-center mb-4`}>
                    <Icon className={`h-7 w-7 ${benefit.color}`} />
                  </div>
                  <CardTitle className="text-2xl">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {benefit.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
