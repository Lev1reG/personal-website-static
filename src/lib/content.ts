// Types mirror levireg-core/api/openapi.yaml (Content schemas).
export interface Hero {
  phrases: string[];
  description: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string;
  link: string | null;
  employment_type: string;
}

export interface Education {
  id: string;
  university: string;
  degree: string;
  period: string;
  link: string | null;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  link: string | null;
  technologies: string[];
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  period: string;
}

export interface Content {
  hero: Hero;
  work_experiences: WorkExperience[];
  education: Education[];
  projects: Project[];
  journey: Milestone[];
}

const API_URL = import.meta.env.CONTENT_API_URL ?? "https://api.levireg.dev";

// Reads the Content snapshot once per build; any failure throws so the build
// fails and Netlify keeps serving the last good deploy.
export async function getContent(): Promise<Content> {
  const url = `${API_URL}/api/v1/content`;
  const res = await fetch(url, { signal: AbortSignal.timeout(15_000) });
  if (!res.ok) throw new Error(`Content API ${url} responded ${res.status}`);

  const body = await res.json();
  if (body?.code !== "ok") {
    throw new Error(`Content API returned code "${body?.code}"`);
  }

  const d = body.data;
  if (
    !Array.isArray(d?.hero?.phrases) ||
    typeof d.hero.description !== "string" ||
    !["work_experiences", "education", "projects", "journey"].every((k) =>
      Array.isArray(d[k]),
    )
  ) {
    throw new Error("Content API returned an unexpected shape");
  }
  return d as Content;
}
