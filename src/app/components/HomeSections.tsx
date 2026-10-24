import type { Project, SiteSettings } from "@/sanity/lib/types";

// Former scrolling home sections, kept for reuse on their own routes.
export function SectionFrame({ id, label }: { id: string; label: string }) {
  return (
    <section id={id} className="home-section">
      <p className="section-tag">{label}</p>
      <div className="section-frame" aria-hidden="true" />
    </section>
  );
}

export function RaySection({ siteSettings }: { siteSettings: SiteSettings | null }) {
  if (!siteSettings || (!siteSettings.bio && !siteSettings.now)) {
    return <SectionFrame id="ray" label="##ray" />;
  }

  return (
    <section id="ray" className="home-section">
      <p className="section-tag">##ray</p>
      {siteSettings.bio && (
        <div className="about-text">
          {siteSettings.bio.split("\n").filter(Boolean).map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      )}
      {siteSettings.now && (
        <div className="about-detail" style={{ gridTemplateColumns: "1fr" }}>
          <div>
            <p className="detail-label">now</p>
            <p className="detail-value">{siteSettings.now}</p>
          </div>
        </div>
      )}
    </section>
  );
}

export function BuildsSection({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return <SectionFrame id="builds" label="##builds" />;
  }

  return (
    <section id="builds" className="home-section">
      <p className="section-tag">##builds</p>
      {projects.map((project, i) => {
        const num = String(i + 1).padStart(2, "0");
        const href = project.links?.[0]?.url;
        const content = (
          <>
            <span className="project-num">{num}</span>
            <div className="project-body">
              <div className="project-name">{project.title}</div>
              {project.summary && <p className="project-desc">{project.summary}</p>}
            </div>
            {href && <span className="project-arrow">&#8599;</span>}
          </>
        );

        return href ? (
          <a key={project._id} className="project-row" href={href} target="_blank" rel="noopener noreferrer">
            {content}
          </a>
        ) : (
          <div key={project._id} className="project-row">
            {content}
          </div>
        );
      })}
    </section>
  );
}
