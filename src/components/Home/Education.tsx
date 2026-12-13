import { ArrowSquareOutIcon } from "@phosphor-icons/react/dist/ssr";
import type { Education as EducationItem } from "@/lib/content";

const Education = ({ experiences }: { experiences: EducationItem[] }) => {
  return (
    <section
      id="education"
      className="flex flex-col items-center justify-center space-y-5 lg:space-y-8 py-8 lg:py-12"
    >
      <h1 className="reveal text-3xl lg:text-4xl xl:text-5xl font-bold text-center dark:text-neutral-100">
        Education
      </h1>
      <div className="w-full space-y-4">
        {experiences.map((exp) => (
          <div key={exp.id} className="reveal">
            <Experience
              university={exp.university}
              degree={exp.degree}
              period={exp.period}
              link={exp.link}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

interface ExperienceProps {
  university: string;
  degree: string;
  period: string;
  link: string | null;
}

const Experience = ({ university, degree, period, link }: ExperienceProps) => {
  return (
    <article
      className="flex flex-col justify-center items-center lg:items-start space-y-2"
      itemScope
      itemType="http://schema.org/EducationalOrganization"
    >
      <div className="w-full flex flex-col lg:flex-row lg:justify-between items-center space-y-2 lg:space-y-0">
        <h2 className="text-lg lg:text-2xl font-bold text-center text-neutral-900 dark:text-neutral-100">
          {link ? (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-neutral-900 dark:text-neutral-100 hover:underline"
              itemProp="educationCredentialAwarded"
              aria-label={`Visit ${university} website`}
            >
              {university}
              <ArrowSquareOutIcon weight="bold" className="flex-shrink-0" />
            </a>
          ) : (
            <span itemProp="educationalCredentialAwarded">{university}</span>
          )}
        </h2>
        <time
          className="text-xs lg:text-sm font-medium dark:text-neutral-400 text-neutral-600 text-center"
          itemProp="dateCreated"
        >
          {period}
        </time>
      </div>
      <p
        className="text-sm lg:text-base font-medium dark:text-neutral-300 text-neutral-700 text-center"
        itemProp="competencyRequired"
      >
        {degree}
      </p>
    </article>
  );
};

export default Education;
