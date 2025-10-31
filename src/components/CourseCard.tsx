import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Code2, Database, Cpu, Globe, Shield, BookOpen } from "lucide-react";

interface CourseCardProps {
  code: string;
  title: string;
  units: number;
  description: string;
  category?: string;
}

const iconMap: { [key: string]: any } = {
  programming: Code2,
  database: Database,
  systems: Cpu,
  web: Globe,
  security: Shield,
  theory: BookOpen,
};

export function CourseCard({ code, title, units, description, category = "theory" }: CourseCardProps) {
  const Icon = iconMap[category] || BookOpen;

  return (
    <Card className="border-2 border-[#E0E0E0] hover:border-[#FFD400] transition-all duration-300 hover:shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="flex items-center gap-2 mb-2">
              <div className="w-10 h-10 rounded-lg bg-[#FFD400] flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-[#2B2B2B]" />
              </div>
              <div>
                <div className="text-[#2B2B2B]">{code}</div>
              </div>
            </CardTitle>
            <p className="text-[#2B2B2B] mt-2">{title}</p>
          </div>
          <div className="px-3 py-1 bg-[#2B2B2B] text-white rounded-full text-sm flex-shrink-0">
            {units} {units === 1 ? 'Unit' : 'Units'}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-[#2B2B2B]/70">{description}</p>
      </CardContent>
    </Card>
  );
}
