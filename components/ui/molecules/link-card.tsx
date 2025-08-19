import { Card, CardContent } from "@/components/ui";
import Link from "next/link";
import {cn} from "@/lib/utils";
export const LinkCard = ({
  href,
    Icon,
  className,
}: {
  href: string;
  Icon: React.ReactNode;
  className?: string;
}) => {
  return (
    <Card className={cn("rounded-2xl bg-primary", className)}>
      <CardContent className="flex items-center justify-center">
        <Link href={href}>
         {Icon}
        </Link>
      </CardContent>
    </Card>
  );
};
