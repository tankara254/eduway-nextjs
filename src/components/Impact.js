const stats = [
  { value: "87,400", label: "Active Learners" },
  { value: "42", label: "Countries Reached" },
  { value: "3.2 M", label: "Lessons Completed" },
  { value: "91%", label: "Completion Rate" },
];

export default function Impact() {
  return (
    <section id="impact" className="py-20 lg:py-28 bg-edu-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-16 text-edu-dark">
          Real <span className="text-edu-primary">Impact</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14">
          {stats.map((stat, i) => (
            <div key={i} className="space-y-3">
              <div className="text-5xl lg:text-6xl font-heading font-bold text-edu-primary">
                {stat.value}
              </div>
              <div className="text-lg lg:text-xl text-edu-gray">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}