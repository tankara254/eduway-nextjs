import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-edu-light via-white to-edu-primary/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold text-edu-dark mb-6 leading-tight">
            EduWay
          </h1>
          <p className="text-xl sm:text-2xl lg:text-3xl max-w-4xl mx-auto mb-10 text-edu-gray">
            Empowering Minds Through Accessible, Engaging, and Inclusive Digital Learning
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Button size="lg">Start Learning Free</Button>
            <Button variant="outline" size="lg">For Educators</Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}