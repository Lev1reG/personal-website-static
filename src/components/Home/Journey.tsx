interface JourneyProps {
  journeyData: Journey[];
}

const Journey = ({ journeyData }: JourneyProps) => {
  return (
    <section
      id="journey"
      className="flex flex-col items-center justify-center space-y-5 lg:space-y-8 py-8 lg:py-12"
    >
      <div className="flex flex-col items-center justify-center space-y-2 lg:space-y-3">
        <h1 className="reveal text-3xl lg:text-4xl xl:text-5xl font-bold text-center dark:text-neutral-100 text-neutral-900">
          Journey
        </h1>
        <p className="reveal text-base lg:text-lg font-medium text-center dark:text-neutral-400 text-neutral-600">
          This section is a curated timeline of milestones, updates, and
          personal highlights throughout my journey.
        </p>
      </div>

      <div className="w-full">
        {journeyData.map((journey, index) => (
          <MyJourney
            key={index}
            title={journey.title}
            description={journey.description}
            date={journey.date}
            isLast={index === journeyData.length - 1}
          />
        ))}
      </div>
    </section>
  );
};

interface Journey {
  title: string;
  description: string;
  date: string;
}

interface MyJourneyProps extends Journey {
  isLast: boolean;
}

const MyJourney = ({ title, description, date, isLast }: MyJourneyProps) => {
  return (
    <article className="reveal-x flex flex-row space-x-2 lg:space-x-5">
      <div className="flex flex-col items-center">
        <div className="reveal-scale w-5 h-5 lg:w-7 lg:h-7 rounded-full bg-brand-500 shadow-sm z-10 flex-shrink-0" />

        {!isLast && (
          <div className="reveal-line w-0.5 h-full bg-neutral-900 dark:bg-neutral-100" />
        )}
      </div>

      <div className="reveal w-full flex flex-col space-y-2 pb-4 lg:pb-8">
        <time className="text-sm lg:text-lg font-medium text-brand-600 dark:text-brand-400">
          {date}
        </time>
        <h2 className="text-lg lg:text-2xl font-bold text-neutral-900 dark:text-neutral-100">
          {title}
        </h2>
        <p className="text-xs dark:text-neutral-400 text-neutral-600">
          {description}
        </p>
      </div>
    </article>
  );
};

export default Journey;
