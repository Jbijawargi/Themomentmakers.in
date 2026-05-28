const experiences = [
  {
    title: "Remote Work Kit",
    description:
      "Comfort-focused onboarding designed for hybrid and remote teams.",
  },
  {
    title: "Developer Welcome Kit",
    description:
      "Minimal, functional essentials for modern engineering teams.",
  },
  {
    title: "Employee Wellness Kit",
    description:
      "Thoughtful workplace comfort and productivity experiences.",
  },
  {
    title: "Culture Pack",
    description:
      "Branded onboarding moments that strengthen team identity.",
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="solutions"
      className="px-8 md:px-20 py-24 bg-white"
    >
      <div className="max-w-3xl mb-16">
        <p className="uppercase tracking-[0.2em] text-sm opacity-60 mb-4">
          Experiences
        </p>

        <h2 className="text-4xl md:text-5xl leading-tight font-semibold">
          Designed around people, not just products.
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {experiences.map((item, index) => (
          <div
            key={index}
            className="p-10 rounded-[32px] bg-[#F8F5F0] hover:-translate-y-1 transition duration-300"
          >
            <h3 className="text-2xl font-medium mb-4">
              {item.title}
            </h3>

            <p className="opacity-70 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}