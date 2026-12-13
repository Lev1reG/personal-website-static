import { Badge } from "@/components/ui/badge";
import { ArrowSquareOutIcon } from "@phosphor-icons/react/dist/ssr";
import ReactMarkdown from "react-markdown";
import type { WorkExperience as WorkExperienceItem } from "@/lib/content";

interface WorkExperienceProps {
  experiences: WorkExperienceItem[];
}

const WorkExperience = ({ experiences }: WorkExperienceProps) => {
  return (
    <section
      id="workexperience"
      className="flex flex-col items-center justify-center space-y-5 lg:space-y-8 py-8 lg:py-12"
    >
      <h1 className="reveal text-3xl lg:text-4xl xl:text-5xl font-bold text-center dark:text-neutral-100">
        Work Experience
      </h1>
      <div className="w-full space-y-4">
        {experiences.map((exp) => (
          <div key={exp.id} className="reveal">
            <Experience
              company={exp.company}
              position={exp.position}
              period={exp.period}
              description={exp.description}
              link={exp.link}
              employmentType={exp.employment_type}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

interface ExperienceProps {
  company: string;
  position: string;
  period: string;
  description: string;
  link: string | null;
  employmentType: string;
}

const Experience = ({
  company,
  position,
  period,
  description,
  link,
  employmentType,
}: ExperienceProps) => {
  return (
    <article
      className="w-full flex flex-col justify-center items-center lg:items-start space-y-2"
      itemScope
      itemType="https://schema.org/WorkExperience"
    >
      <div className="w-full flex lg:flex-row flex-col justify-between items-center space-y-2 lg:space-y-0">
        <div className="flex lg:flex-row flex-col items-center space-y-2 lg:space-y-0 lg:space-x-4">
          <h2
            className="text-lg lg:text-2xl font-bold text-neutral-900 dark:text-neutral-100"
            itemProp="worksFor"
            itemScope
            itemType="https://schema.org/Organization"
          >
            {link ? (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-neutral-900 dark:text-neutral-100 hover:underline"
                itemProp="name"
                aria-label={`Visit ${company} website`}
              >
                {company}
                <ArrowSquareOutIcon weight="bold" className="flex-shrink-0" />
              </a>
            ) : (
              <span itemProp="name">{company}</span>
            )}
          </h2>
          <Badge variant="default" itemProp="employmentType">
            {employmentType}
          </Badge>
        </div>
        <time
          className="text-xs lg:text-sm font-medium text-center dark:text-neutral-300 text-neutral-700"
          itemProp="datePublished"
        >
          {period}
        </time>
      </div>
      <h3
        className="text-sm lg:text-base font-medium text-center dark:text-neutral-300 text-neutral-700"
        itemProp="jobTitle"
      >
        {position}
      </h3>
      <div
        className="prose prose-sm max-w-none text-xs lg:text-sm text-center lg:text-left [&_*]:text-neutral-600 [&_*]:dark:text-neutral-400 [&_p]:my-0 [&_ul]:my-0"
        itemProp="description"
      >
        <ReactMarkdown>{description}</ReactMarkdown>
      </div>
    </article>
  );
};

export default WorkExperience;
