/* =========================================================
   DESIGN PROCESS
   Step strip in the /design hero
========================================================= */

type DesignProcessProps = {
  steps: readonly string[];
};

export default function DesignProcess({ steps }: DesignProcessProps) {
  return (
    <ol className="role-process" aria-label="How I work">
      {steps.map((step, index) => (
        <li key={step} style={{ animationDelay: `${index * 90}ms` }}>
          <span className="role-process-number">
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="role-process-label">{step}</span>
        </li>
      ))}
    </ol>
  );
}
