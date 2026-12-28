import Portrait from "@/components/about/Portrait";

/* =========================================================
   ABOUT KANES
   The function below is shown as code beside the card, so
   keep its lines short.
========================================================= */

export function AboutKanes() {
  return (
    <article className="card">
      <Portrait />
      <h3>Kanes</h3>
      <p>Designer & Developer</p>
      <ul>
        <li>UX/UI</li>
        <li>Frontend</li>
      </ul>
    </article>
  );
}
