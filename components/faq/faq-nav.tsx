"use client";

import { useEffect, useState } from "react";

/** Category list that highlights the section you're reading. */
export function FaqNav({ categories }: { categories: { id: string; title: string }[] }) {
  const [active, setActive] = useState(categories[0]?.id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      // a thin band about a third of the way down the screen: whichever section crosses it is active
      { rootMargin: "-30% 0px -65% 0px" },
    );
    categories.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [categories]);

  return (
    <nav className="faqp__nav" aria-label="FAQ categories">
      <b>Categories</b>
      <ul>
        {categories.map((c) => (
          <li key={c.id}>
            <a href={`#${c.id}`} aria-current={c.id === active ? "true" : undefined}>
              {c.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
