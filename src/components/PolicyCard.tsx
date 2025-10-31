import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { LucideIcon } from "lucide-react";

interface PolicyCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  highlight?: boolean;
}

export function PolicyCard({ icon: Icon, title, description, highlight = false }: PolicyCardProps) {
  return (
    <Card className={`${highlight ? 'border-4 border-[#FFD400] bg-[#FFD400]/5' : 'border-2 border-[#E0E0E0]'}`}>
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-lg ${highlight ? 'bg-[#FFD400]' : 'bg-[#2B2B2B]'} flex items-center justify-center`}>
            <Icon className={`w-6 h-6 ${highlight ? 'text-[#2B2B2B]' : 'text-white'}`} />
          </div>
          <span className="text-[#2B2B2B]">{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-[#2B2B2B]/80">{description}</p>
      </CardContent>
    </Card>
  );
}
