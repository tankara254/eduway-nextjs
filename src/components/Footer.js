export default function Footer() {
  return (
    <footer className="bg-edu-dark text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-10 h-10 bg-edu-primary rounded-full flex items-center justify-center text-edu-dark font-bold">
            E
          </div>
          <span className="font-heading font-bold text-xl">EduWay</span>
        </div>

        <p className="max-w-2xl mx-auto mb-6 opacity-80">
          Making quality education accessible to everyone – aligned with UN SDG 4.
        </p>

        <p className="text-sm opacity-70">
          © {new Date().getFullYear()} EduWay. All rights reserved.
        </p>
      </div>
    </footer>
  );
}