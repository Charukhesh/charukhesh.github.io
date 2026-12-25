import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import rehypeKatex from "rehype-katex";
import Link from "next/link";
import { getProjectBySlug, flagshipProjects } from "@/data/projects";

// If you have a custom mdx-components file, import it here:
// import { mdxComponents } from "@/components/mdx-components";

/**
 * REQUIRED FOR GITHUB PAGES (Static Export):
 * This tells Next.js exactly which dynamic [slug] pages to build at compile time.
 */
export function generateStaticParams() {
  return flagshipProjects
    .filter((project) => project.hasCaseStudy)
    .map((project) => ({
      slug: project.slug,
    }));
}

/** Each case study gets its own tab title and link preview text. */
export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  return project ? { title: `${project.title} | Charukhesh B R`, description: project.summary } : {};
}

export default async function CaseStudyPage({ params }: { params: { slug: string } }) {
  // 1. Validate that the project exists in data/projects.ts
  const project = getProjectBySlug(params.slug);
  
  if (!project || !project.hasCaseStudy) {
    notFound();
  }

  // 2. Locate and read the corresponding MDX file
  const filePath = path.join(process.cwd(), "content", "case-studies", `${params.slug}.mdx`);
  
  let source = "";
  try {
    source = fs.readFileSync(filePath, "utf8");
  } catch (error) {
    console.error(`Case study MDX file not found at: ${filePath}`);
    notFound();
  }

  return (
    <main className="page">
      <div className="case narrow">
        <Link href="/projects" className="more">All work</Link>

        <header>
          <h1>{project.title}</h1>
          <p>{[project.institution, project.advisor].filter(Boolean).join(", ")}</p>
          {project.repo.url && (
            <p className="actions">
              <a href={project.repo.url} target="_blank" rel="noopener noreferrer" className="more">
                Code on GitHub
              </a>
            </p>
          )}
        </header>

        <article className="case-study-body">
          <MDXRemote
            source={source}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkMath, remarkGfm],
                rehypePlugins: [rehypeKatex],
              },
              parseFrontmatter: true, // Automatically handles YAML --- frontmatter block at the top of files
            }}
          />
        </article>
      </div>
    </main>
  );
}
