import { BookOpen, Users, Lightbulb, Globe } from "lucide-react";

const features = [
  { icon: BookOpen, title: "Interactive Courses", desc: "Bite-sized, mobile-first lessons with quizzes and real-world projects." },
  { icon: Users, title: "Community Learning", desc: "Peer groups, mentors and live discussions in local languages." },
  { icon: Lightbulb, title: "Skill-Based Tracks", desc: "Digital literacy, entrepreneurship, coding, health & agriculture." },
  { icon: Globe, title: "Offline Access", desc: "Download content for areas with limited connectivity." },
];

export default function Features() {
  return (
    <section id="features" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl lg:text-5xl font-heading font-bold text-center mb-16 text-edu-dark">
          Why <span className="text-edu-primary">EduWay</span>?
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 hover:-translate-y-2"
            >
              <div className="w-14 h-14 bg-edu-primary/10 rounded-xl flex items-center justify-center mb-6">
                <f.icon className="w-8 h-8 text-edu-primary" />
              </div>
              <h3 className="text-xl lg:text-2xl font-heading font-semibold mb-4 text-edu-dark">
                {f.title}
              </h3>
              <p className="text-edu-gray leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}