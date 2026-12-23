import Link from "next/link";
import { DetailList, PageHeader } from "@/components/Layout";
import PhotoGallery from "@/components/PhotoGallery";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Our work",
  description:
    "Finished canopy and awning jobs by JBA Ventures: break areas, equipment covers, apartment entrances and more.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Our work"
        intro="Real jobs, photographed on site. Select a photo to see it full size."
      />
      <section className="section">
        <div className="container">
          {projects.map((project) => (
            <article className="project" key={project.title}>
              <PhotoGallery photos={project.photos} />
              <div className="stack">
                <h2>{project.title}</h2>
                <p className="lead">{project.summary}</p>
                <DetailList items={project.details} />
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="tinted section">
        <div className="container two-columns">
          <h2>Multi-opening projects</h2>
          <div className="stack">
            <p className="lead">
              Whether you need just the front or all 10 sides, we&apos;ve got you covered.
            </p>
            <Link className="button" href="/quote">
              Tell us about your property
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
