import PixelIcon from "@/components/pixel/PixelIcon";

import { certifications, experiences } from "@/data/home";
import { messages } from "@/i18n";

/* =========================================================
   EXPERIENCE SECTION
   Jobs first, then the certifications as a smaller list
========================================================= */

export default function ExperienceSection() {
  const t = messages.en.experience;

  return (
    <section id="experience" className="section site-shell">
      <div className="section-heading">
        <h2>{t.title}</h2>
      </div>

      {/* =====================================================
          JOBS
      ===================================================== */}

      <ul className="experience-list">
        {experiences.map(({ period, company, role, summary, type }) => (
          <li key={company} className="experience-row">
            <span className="experience-period">{period}</span>

            <div>
              <h3 className="experience-company">{company}</h3>

              <p className="experience-role">{role}</p>
            </div>

            <p className="experience-summary">{summary}</p>

            <span className="experience-type">{type}</span>
          </li>
        ))}
      </ul>

      {/* =====================================================
          CERTIFICATIONS
      ===================================================== */}

      <div className="certifications">
        <h3>{t.certifications}</h3>

        <ul>
          {certifications.map(({ year, provider, program, credentialUrl }) => (
            <li key={program}>
              <a href={credentialUrl} target="_blank" rel="noreferrer">
                <span className="certification-program">{program}</span>

                <span className="certification-meta">
                  {provider} · {year}
                </span>

                <PixelIcon name="arrow-up-right" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
