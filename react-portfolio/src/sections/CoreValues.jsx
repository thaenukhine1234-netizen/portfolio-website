const values = [
  {
    title: "Creativity",
    image: "assets/images/gallery/creative-mindset.webp",
    alt: "Creative mindset and personal expression",
    text: "I look at challenges from more than one angle—combining curiosity, imagination and practical experimentation to find a way forward when the obvious answer is not enough.",
  },
  {
    title: "Integrity",
    image: "assets/images/gallery/break-the-boundary.webp",
    alt: "Breaking boundaries for positive change",
    text: "I stay grounded in what is right, even when the path is difficult. Resilience and boldness help me challenge boundaries, learn from setbacks and turn conviction into positive change.",
  },
  {
    title: "Empowerment",
    image: "assets/images/values-leadership.webp",
    alt: "Leadership that empowers the next generation",
    text: "I believe leadership is measured by the capacity it creates in others. I use my experience to encourage young people—especially young women—to see their potential, build confidence and lead change.",
  },
];

export default function CoreValues() {
  return (
    <section id="values" className="section-pad border-y border-ink/10 bg-paper">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4">
              <span className="eyebrow">02 — Core values</span>
              <span className="section-rule"></span>
            </div>
            <h2 className="display-lg reveal mt-6 max-w-2xl text-balance">
              The principles behind the <span className="italic text-clay">work.</span>
            </h2>
          </div>
          <p className="body-copy reveal reveal-delay-1 max-w-md lg:col-span-5 lg:pb-2">
            How I think, act and create space for others to grow—across public health, digital transformation and everyday leadership.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-14">
          {values.map((value, index) => (
            <article key={value.title} className={`reveal ${index ? `reveal-delay-${index}` : ""} group overflow-hidden rounded-3xl border border-ink/10 bg-cream shadow-card transition duration-500 hover:-translate-y-2 hover:shadow-lift`}>
              <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                <img src={value.image} alt={value.alt} className="h-full w-full object-cover object-center transition duration-700 ease-out group-hover:scale-105" loading="lazy" decoding="async" />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/45 to-transparent opacity-70" aria-hidden="true"></span>
                <span className="absolute left-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-cream/35 bg-forest/75 font-display text-lg text-cream backdrop-blur-sm" aria-hidden="true">0{index + 1}</span>
              </div>
              <div className="p-6 sm:p-7">
                <h3 className="font-display text-2xl">{value.title}</h3>
                <p className="mt-3 body-copy">{value.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
