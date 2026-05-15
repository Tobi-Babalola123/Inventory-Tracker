import { motion } from "motion/react";
import { FileText, Settings, Package } from "lucide-react";
import { Card, CardContent } from "./ui/card";

type PlaceholderSectionProps = {
  title: string;
  description: string;
  icon: "reports" | "settings";
};

export function PlaceholderSection({
  title,
  description,
  icon,
}: PlaceholderSectionProps) {
  const icons = {
    reports: FileText,
    settings: Settings,
  };

  const Icon = icons[icon];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2">{title}</h1>
        <p className="text-muted-foreground">{description}</p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="border-border bg-card/50 backdrop-blur-sm">
          <CardContent className="flex flex-col items-center justify-center py-20">
            <div className="p-6 rounded-full bg-primary/10 mb-6">
              <Icon className="h-16 w-16 text-primary" />
            </div>
            <h2 className="mb-2">Coming Soon</h2>
            <p className="text-muted-foreground text-center max-w-md">
              This feature is under development. Check back soon for updates!
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
