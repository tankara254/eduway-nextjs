import Button from "@/components/ui/Button";

export default function Cta() {
  return (
    <section id="get-started" className="py-20 lg:py-28 bg-gradient-to-br from-edu-primary/10 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-6 text-edu-dark">
          Ready to Learn & Grow?
        </h2>
        <p className="text-xl lg:text-2xl max-w-3xl mx-auto mb-10 text-edu-gray">
          Join thousands already building brighter futures through free, high-quality education.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <Button size="lg">Create Free Account</Button>
          <Button variant="outline" size="lg">Contact Our Team</Button>
        </div>
      </div>
    </section>
  );
}