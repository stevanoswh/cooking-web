// app/page.tsx
"use client";
import Image from "next/image";
import Link from "next/link";

type Cuisine = {
  name: string;
  slug: string;
  image: string;
  blurb: string;
};

const cuisines: Cuisine[] = [
  {
    name: "Italian",
    slug: "italian",
    image: "/cuisines/italian.jpg",
    blurb: "Pasta, risotto, and slow-simmered sauces.",
  },
  {
    name: "Chinese",
    slug: "chinese",
    image: "/cuisines/chinese.jpg",
    blurb: "Wok hei, dim sum, and regional classics.",
  },
  {
    name: "Mexican",
    slug: "mexican",
    image: "/cuisines/mexican.jpg",
    blurb: "Tacos, moles, and bright salsas.",
  },
  {
    name: "Indian",
    slug: "indian",
    image: "/cuisines/indian.jpg",
    blurb: "Masalas, biryanis, and rich curries.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-dvh bg-sky-50">
      {/* Hero */}
      <section className="border-b border-sky-100">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:py-20 lg:grid-cols-2">
          {/* Left: heading + paragraph */}
          <div className="space-y-6">
            <span className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-xs font-medium text-sky-800 ring-1 ring-inset ring-sky-200">
              Fresh & Home-Cooked
            </span>
            <h1 className="text-4xl font-bold leading-tight text-sky-950 md:text-5xl">
              Cook delicious meals with clear, step-by-step recipes
            </h1>
            <p className="max-w-prose text-sky-800/90">
              Explore weeknight-friendly dishes, master foundational skills, and
              discover flavors from around the world—without complicated
              ingredients.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/recipes"
                className="rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-sm ring-1 ring-sky-600/10 transition hover:bg-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                Browse Recipes
              </Link>
              <Link
                href="/guides"
                className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-sky-900 shadow-sm ring-1 ring-sky-200 transition hover:bg-sky-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                Cooking Guides
              </Link>
            </div>
          </div>

          {/* Right: image */}
          <div className="relative h-72 w-full overflow-hidden rounded-3xl shadow-lg ring-1 ring-sky-100 md:h-[28rem]">
            <Image
              src="/hero-cooking.png"
              alt="Fresh ingredients and a skillet on a kitchen counter"
              fill
              priority
              className="object-cover"
            />
            {/* subtle gradient edge */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-sky-50/30 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Cuisine cards */}
      <section aria-labelledby="cuisine-heading" className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-16">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h2
                id="cuisine-heading"
                className="text-2xl font-semibold text-sky-950 md:text-3xl"
              >
                Explore by cuisine
              </h2>
              <p className="mt-1 text-sky-700">
                Four starting points—pick a style and start cooking.
              </p>
            </div>
            <Link
              href="/cuisines"
              className="text-sm font-semibold text-sky-700 hover:text-sky-900"
            >
              View all →
            </Link>
          </div>

          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cuisines.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/cuisines/${c.slug}`}
                  className="group block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-sky-100 transition hover:shadow-md hover:ring-sky-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <div className="relative h-40 w-full">
                    <Image
                      src={c.image}
                      alt={`${c.name} cuisine`}
                      fill
                      className="object-cover transition duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="space-y-1 p-4">
                    <h3 className="text-lg font-semibold text-sky-950">
                      {c.name}
                    </h3>
                    <p className="text-sm text-sky-700">{c.blurb}</p>
                    <span className="inline-flex items-center text-sm font-medium text-sky-700">
                      Explore recipes
                      <svg
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                        className="ml-1 h-4 w-4 transition group-hover:translate-x-0.5"
                      >
                        <path
                          d="M7 5l5 5-5 5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
