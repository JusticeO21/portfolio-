import { Card, CardContent, CardHeader } from "@/components/ui";
import { cn } from "@/lib";

interface ExperienceCardProps {
  yearsOfExperience: number;
  description: string;
  experiences: ExperienceProps[];
  className?: string;
}
export const ExperienceCard = ({
  yearsOfExperience,
  description,
  experiences,
  className,
}: ExperienceCardProps) => {
  return (
    <Card
      className={cn(
        "shadow-none gap-6 bg-primary text-secondary-foreground",
        className
      )}
    >
      <CardHeader className="flex flex-col gap-4">
        <span className="text-sm font-light uppercase">
          {yearsOfExperience} years of
        </span>
        <h2 className="font-light text-3xl">{description}</h2>
      </CardHeader>

      <CardContent className="flex flex-col gap-8">
        {experiences.map((experience, index) => (
          <Experience key={index} {...experience} />
        ))}
      </CardContent>
    </Card>
  );
};

interface ExperienceProps {
  role: string;
  company: string;
  date: string;
  outdated?: boolean;
}

const Experience = ({ role, company, date, outdated }: ExperienceProps) => {
  return (
    <div className="flex gap-4 items-center justify-between w-full text-secondary-foreground">
      <h3
        className={cn(
          `font-light text-3xl capitalize ${
            outdated ? "line-through text-secondary-foreground" : ""
          }`
        )}
      >
        {role}
      </h3>
      <div className="flex flex-col items-center">
        <span className="font-semibold">{company}</span>
        <span className="text-secondary-foreground text-sm">{date}</span>
      </div>
    </div>
  );
};
