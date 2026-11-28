import { Link } from "wouter";
import { Calendar, MapPin, GraduationCap, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useLang } from "@/lib/i18n";

type Opp = {
  id: number;
  title: string;
  titleAr: string;
  type: string;
  category: { ar: string; en: string };
  countryCode: string;
  countryName: string;
  countryNameAr: string;
  organization: string;
  degreeLevel: string;
  field: string;
  funding: string;
  deadline: string | null;
  deadlineType: "call" | "rolling";
  featured?: boolean;
};

export function OpportunityCard({ opp, flag }: { opp: Opp; flag?: string }) {
  const { lang, t } = useLang();
  const title = lang === "ar" ? opp.titleAr : opp.title;
  const country = lang === "ar" ? opp.countryNameAr : opp.countryName;

  const daysUntil = opp.deadline
    ? Math.ceil(
        (new Date(opp.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24),
      )
    : null;
  const urgent = daysUntil !== null && daysUntil <= 30 && daysUntil >= 0;

  return (
    <Link href={`/opportunities/${opp.id}`}>
      <Card className="group h-full min-w-0 max-w-full overflow-hidden p-5 hover-elevate transition-all cursor-pointer border-border/60 hover:border-primary/40 hover:shadow-lg flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-3xl leading-none shrink-0">{flag ?? "🌍"}</span>
            <div className="text-xs text-muted-foreground min-w-0">
              <div className="flex items-center gap-1 break-words">
                <MapPin className="h-3 w-3 shrink-0" />
                <span className="break-words">{country}</span>
              </div>
            </div>
          </div>
          {opp.featured && (
            <Badge className="bg-accent text-accent-foreground gap-1 shrink-0 whitespace-nowrap">
              <Sparkles className="h-3 w-3 shrink-0" />
              {lang === "ar" ? "مميزة" : "Featured"}
            </Badge>
          )}
        </div>

        <h3 className="font-bold text-base leading-snug line-clamp-2 break-words min-w-0 group-hover:text-primary transition-colors">
          {title}
        </h3>

        <p className="text-xs text-muted-foreground line-clamp-1 break-words min-w-0">
          {opp.organization}
        </p>

        <div className="flex flex-wrap gap-1.5 mt-auto min-w-0 max-w-full">
          <Badge
            variant="outline"
            className="text-xs max-w-full min-w-0 h-auto py-1 px-2.5 whitespace-normal break-words text-start items-start leading-snug"
          >
            <GraduationCap className="h-3.5 w-3.5 mr-1 ml-1 shrink-0 mt-0.5" />
            <span className="break-words min-w-0 flex-1">{opp.degreeLevel}</span>
          </Badge>

          <Badge
            variant={opp.type === "scholarship" ? "secondary" : "default"}
            className="text-xs max-w-full min-w-0 h-auto py-1 px-2.5 whitespace-normal break-words text-start leading-snug shrink-0"
          >
            <span className="break-words">
              {lang === "ar" ? opp.category.ar : opp.category.en}
            </span>
          </Badge>

          <Badge
            variant="outline"
            className="text-xs max-w-full min-w-0 h-auto py-1 px-2.5 whitespace-normal break-words text-start items-start leading-snug"
          >
            <span className="break-words min-w-0 flex-1">{opp.funding}</span>
          </Badge>
        </div>

        <div className="flex items-center justify-between gap-2 pt-3 border-t border-border/50 text-xs min-w-0">
          <div
            className={`flex items-center gap-1 min-w-0 ${
              urgent ? "text-destructive font-medium" : "text-muted-foreground"
            }`}
          >
            <Calendar className="h-3 w-3 shrink-0" />
            {opp.deadline ? (
              <span className="break-words">
                {new Date(opp.deadline).toLocaleDateString(
                  lang === "ar" ? "ar-EG" : "en-US",
                  {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  },
                )}
              </span>
            ) : opp.deadlineType === "rolling" ? (
              <span className="break-words">
                {lang === "ar"
                  ? "لا يوجد موعد سنوي ثابت"
                  : "No fixed annual deadline"}
              </span>
            ) : (
              <span className="break-words">
                {lang === "ar" ? "راجع النداء الرسمي" : "Check the official call"}
              </span>
            )}
          </div>

          {daysUntil !== null && daysUntil >= 0 && (
            <span
              className={`text-xs shrink-0 ${
                urgent ? "text-destructive" : "text-muted-foreground"
              }`}
            >
              {lang === "ar" ? `يوم ${daysUntil}` : `${daysUntil}d left`}
            </span>
          )}
        </div>
      </Card>
    </Link>
  );
    }
