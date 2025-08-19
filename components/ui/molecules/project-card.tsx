import { Card, CardContent, CardFooter } from "..";
import { Badge } from "@/components/ui";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib";
import { Navigation } from "lucide-react";
interface ProjectCardProps {
  title: string;
  image: string;
  link: string;
  stack: string[];
  companyName: string;
  className?: string;
}

export const ProjectCard = ({
  title,
  image,
  link,
  stack,
  companyName,
  className,
}: ProjectCardProps) => {
  return (
    <Card className={cn("shadow-none bg-primary gap-5", className)}>
      <CardContent className="flex flex-col gap-6">
        <div className="relative h-[200px] md:h-[300px] w-full rounded-2xl overflow-hidden">
          <Image src={image} alt="" fill />
        </div>

        <div className="flex flex-col gap-2">
          <span className="uppercase text-secondary-foreground text-sm">
            project at {companyName}
          </span>
          <div className="flex items-center gap-4">
            <h2 className="font-medium text-xl uppercase">{title}</h2>
            <Link href={link} className="text-secondary-foreground">
              <Navigation size={25} />
            </Link>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex gap-2 flex-wrap">
        {stack.map((stack, index) => (
          <Badge variant="secondary" className="bg-secondary/50" key={index}>
            {stack}
          </Badge>
        ))}
      </CardFooter>
    </Card>
  );
};
