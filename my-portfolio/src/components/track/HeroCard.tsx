import Image from "next/image";

/* =========================================================
   HERO CARD
   Everything from "export default" down is shown as code in
   the hero, so keep it short.
========================================================= */

type HeroCardProps = {
  title: string;
  tags: readonly string[];
  image: string;
};

export default function HeroCard({ title, tags, image }: HeroCardProps) {
  return (
    <article className="hero-card">
      <Image src={image} alt="" width={640} height={400} priority />

      <h2>{title}</h2>

      <ul>
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </article>
  );
}
