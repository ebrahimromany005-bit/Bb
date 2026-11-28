import { useParams, Link } from "wouter";
import { useEffect } from "react";
import { useCreateApplication, getListApplicationsQueryKey } from "@workspace/api-client-react";
import { getLocalOpportunity, localCountries, opportunities as localOpportunities } from "@/data/opportunities";
import { useQueryClient } from "@tanstack/react-query";
import { useLang } from "@/lib/i18n";
import { useGuestUserId } from "@/hooks/useGuestUserId";
import { useToast } from "@/hooks/use-toast";
import { AdSlot } from "@/components/AdSlot";
import { OpportunityCard } from "@/components/OpportunityCard";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowUpRight,
  BookmarkPlus,
  Calendar,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Share2,
  Sparkles,
  Target,
} from "lucide-react";

export default function OpportunityDetail() {
  const params = useParams();
  const id = Number(params["id"]);
  const { lang, t } = useLang();
  const userId = useGuestUserId();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const local = getLocalOpportunity(id);
  const opp = { data: local, isLoading: false };
  const countries = { data: localCountries };
  const related = { data: localOpportunities.filter((item) => item.field === local?.field) };

  const createApp = useCreateApplication();

  if (opp.isLoading || !opp.data) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-6xl overflow-x-clip">
        <Card className="h-96 animate-pulse bg-muted" />
      </div>
    );
  }

  const o = opp.data;
  const flag = countries.data?.find((c) => c.code === o.countryCode)?.flag;
  const title = lang === "ar" ? o.titleAr : o.title;
  const country = lang === "ar" ? o.countryNameAr : o.countryName;
  const days = o.deadline
    ? Math.ceil((new Date(o.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    : null;

  const applyHref = o.applicationUrl;

  useEffect(() => {
    document.title = `${title} | Global Scholar Guide`;
    const description = document.querySelector('meta[name="description"]') ?? document.createElement("meta");
    description.setAttribute("name", "description");
    description.setAttribute("content", o.overview[lang].slice(0, 155));
    document.head.appendChild(description);
    const scriptId = "opportunity-schema";
    document.getElementById(scriptId)?.remove();
    const script = document.createElement("script");
    script.id = scriptId;
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: title,
      description: o.overview[lang],
      inLanguage: lang,
      dateModified: new Date().toISOString().slice(0, 10),
      publisher: { "@type": "Organization", name: "Global Scholar Guide", url: "https://globalscholarguide.online" },
      mainEntityOfPage: `https://globalscholarguide.online/opportunities/${o.id}`,
    });
    document.head.appendChild(script);
    return () => document.getElementById(scriptId)?.remove();
  }, [lang, o, title]);

  const onTrack = () => {
    createApp.mutate(
      {
        data: {
          userId,
          opportunityId: o.id,
          status: "planning",
        },
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListApplicationsQueryKey({ userId }) });
          toast({
            title: lang === "ar" ? "تمت إضافة الطلب" : "Application tracked",
            description: lang === "ar" ? "ستجدها في صفحة الطلبات" : "Find it on your tracker page.",
          });
        },
        onError: () => {
          toast({
            title: lang === "ar" ? "تعذر إضافة الطلب" : "Could not track",
            variant: "destructive",
          });
        },
      },
    );
  };

  const onShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // user cancelled
      }
    } else {
      await navigator.clipboard.writeText(url);
      toast({
        title: lang === "ar" ? "تم نسخ الرابط" : "Link copied",
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl min-w-0 max-w-full overflow-x-clip">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 min-w-0 max-w-full">
        <div className="lg:col-span-2 space-y-6 min-w-0 max-w-full">
          <Card className="p-6 md:p-8 min-w-0 max-w-full overflow-hidden">
            <div className="flex items-start gap-4 mb-4 min-w-0">
              <span className="text-6xl leading-none shrink-0">{flag ?? "🌍"}</span>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground mb-1 min-w-0">
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span className="break-words">{country}</span>
                  <span>•</span>
                  <span className="break-words min-w-0">{o.organization}</span>
                </div>
                <h1 className="text-2xl md:text-3xl font-extrabold leading-tight break-words min-w-0">
                  {title}
                </h1>
              </div>
              {o.featured && (
                <Badge className="bg-accent text-accent-foreground gap-1 shrink-0 whitespace-nowrap">
                  <Sparkles className="h-3 w-3 shrink-0" />
                  {lang === "ar" ? "مميزة" : "Featured"}
                </Badge>
              )}
            </div>

            <div className="flex flex-wrap gap-2 mb-6 min-w-0 max-w-full">
              <Badge
                variant="outline"
                className="max-w-full min-w-0 h-auto py-1 px-2.5 whitespace-normal break-words text-start items-start leading-snug"
              >
                <GraduationCap className="h-3 w-3 mr-1 ml-1 shrink-0 mt-0.5" />
                <span className="break-words min-w-0 flex-1">{o.degreeLevel}</span>
              </Badge>
              <Badge
                variant="secondary"
                className="max-w-full min-w-0 h-auto py-1 px-2.5 whitespace-normal break-words text-start leading-snug shrink-0"
              >
                <span className="break-words">{o.category[lang]}</span>
              </Badge>
              <Badge
                variant="outline"
                className="max-w-full min-w-0 h-auto py-1 px-2.5 whitespace-normal break-words text-start items-start leading-snug"
              >
                <span className="break-words min-w-0 flex-1">{o.funding}</span>
              </Badge>
              <Badge
                variant="outline"
                className="max-w-full min-w-0 h-auto py-1 px-2.5 whitespace-normal break-words text-start items-start leading-snug"
              >
                <span className="break-words min-w-0 flex-1">{o.field}</span>
              </Badge>
              {o.amount && (
                <Badge
                  variant="outline"
                  className="max-w-full min-w-0 h-auto py-1 px-2.5 whitespace-normal break-words text-start items-start leading-snug"
                >
                  <span className="break-words min-w-0 flex-1">{o.amount}</span>
                </Badge>
              )}
              {o.duration && (
                <Badge
                  variant="outline"
                  className="max-w-full min-w-0 h-auto py-1 px-2.5 whitespace-normal break-words text-start items-start leading-snug"
                >
                  <span className="break-words min-w-0 flex-1">{o.duration}</span>
                </Badge>
              )}
            </div>

            <p className="text-base leading-relaxed text-muted-foreground break-words min-w-0">
              {o.overview[lang]}
            </p>
          </Card>

          <Card className="p-6 min-w-0 max-w-full overflow-hidden">
            <h2 className="font-bold text-lg mb-3 flex items-center gap-2 min-w-0">
              <Target className="h-5 w-5 text-primary shrink-0" />
              <span className="break-words">{t("eligibility")}</span>
            </h2>
            <ul className="space-y-2 text-muted-foreground min-w-0">
              {o.eligibilityCriteria[lang].map((item) => (
                <li key={item} className="flex gap-2 min-w-0">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="break-words min-w-0 flex-1">{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-6 min-w-0 max-w-full overflow-hidden">
            <h2 className="font-bold text-lg mb-3 break-words">
              {lang === "ar" ? "التمويل والمزايا المقدمة" : "Financial Benefits"}
            </h2>
            <ul className="space-y-2 text-muted-foreground min-w-0">
              {o.financialBenefits[lang].map((b, i) => (
                <li key={i} className="flex items-start gap-2 min-w-0">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="break-words min-w-0 flex-1">{b}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-6 min-w-0 max-w-full overflow-hidden">
            <h2 className="font-bold text-lg mb-3 break-words">
              {lang === "ar" ? "المستندات المطلوبة" : "Required Documents"}
            </h2>
            <ul className="space-y-2 text-muted-foreground min-w-0">
              {o.requiredDocuments[lang].map((r, i) => (
                <li key={i} className="flex items-start gap-2 min-w-0">
                  <span className="bg-secondary/15 text-secondary rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="break-words min-w-0 flex-1">{r}</span>
                </li>
              ))}
            </ul>
          </Card>

          <AdSlot slot="detail_inpage" size="inline" />

          <Card className="p-6 bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/30 min-w-0 max-w-full overflow-hidden">
            <div className="flex items-center gap-3 mb-2 min-w-0">
              <Sparkles className="h-5 w-5 text-primary shrink-0" />
              <h3 className="font-bold break-words">
                {lang === "ar" ? "كيف تتقدم على هذه الفرصة" : "How to apply"}
              </h3>
            </div>
            <ol className="space-y-2 text-sm text-muted-foreground min-w-0">
              {o.applicationSteps[lang].map((step, i) => (
                <li key={step} className="flex gap-2 min-w-0">
                  <span className="bg-primary/15 text-primary rounded-full w-6 h-6 flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                    {i + 1}
                  </span>
                  <span className="break-words min-w-0 flex-1">{step}</span>
                </li>
              ))}
              <p className="text-xs text-muted-foreground break-words">
                {lang === "ar"
                  ? "💡 نصيحة: تأكد من قراءة شروط الأهلية والمستندات المطلوبة قبل التقديم."
                  : "💡 Tip: review eligibility and required documents carefully before applying."}
              </p>
            </ol>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-4 min-w-0 max-w-full">
          <Card className="p-6 lg:sticky lg:top-20 min-w-0 max-w-full overflow-hidden">
            <div className="text-center mb-4 min-w-0">
              <div className="text-xs text-muted-foreground mb-1">{t("deadline")}</div>
              {o.deadline && days !== null ? (
                <>
                  <div className="text-2xl font-extrabold break-words">
                    {new Date(o.deadline).toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </div>
                  <div className={`text-sm mt-1 ${days < 30 ? "text-destructive" : "text-primary"}`}>
                    <Calendar className="h-3 w-3 inline mr-1 ml-1" />
                    {days > 0
                      ? lang === "ar"
                        ? `متبقي ${days} يوم`
                        : `${days} days left`
                      : lang === "ar"
                        ? "انتهى"
                        : "Closed"}
                  </div>
                </>
              ) : (
                <div className="text-sm text-muted-foreground break-words">
                  <Calendar className="h-4 w-4 inline mr-1 ml-1" />
                  {o.deadlineType === "rolling"
                    ? lang === "ar"
                      ? "لا يوجد موعد نهائي سنوي ثابت"
                      : "No fixed annual deadline"
                    : lang === "ar"
                      ? "راجع النداء الرسمي الحالي"
                      : "Check the current official call"}
                </div>
              )}
            </div>

            <div className="space-y-2 min-w-0">
              {o.programUrl && (
                <Button asChild variant="outline" className="w-full gap-2 h-auto py-2 whitespace-normal break-words">
                  <a href={o.programUrl} target="_blank" rel="noopener noreferrer">
                    <span className="break-words">{lang === "ar" ? "صفحة البرنامج الرسمية" : "Official programme page"}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                </Button>
              )}
              {applyHref ? (
                <Button asChild className="w-full gap-2 h-auto py-2 whitespace-normal break-words" size="lg">
                  <a href={applyHref} target="_blank" rel="noopener noreferrer">
                    <span className="break-words">{t("apply_now")}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                </Button>
              ) : (
                <p className="text-xs text-muted-foreground text-center break-words">
                  {lang === "ar"
                    ? "رابط التقديم الرسمي غير متاح حالياً."
                    : "The official application link is currently unavailable."}
                </p>
              )}
              <Button onClick={onTrack} variant="outline" className="w-full gap-2 h-auto py-2 whitespace-normal break-words">
                <BookmarkPlus className="h-4 w-4 shrink-0" />
                <span className="break-words">{t("track_application")}</span>
              </Button>
              <Button onClick={onShare} variant="ghost" className="w-full gap-2 h-auto py-2 whitespace-normal break-words">
                <Share2 className="h-4 w-4 shrink-0" />
                <span className="break-words">{t("share")}</span>
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Related */}
      <section className="mt-12 min-w-0 max-w-full">
        <h2 className="text-2xl font-bold mb-4 break-words">{t("related_opportunities")}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 min-w-0">
          {related.data
            ?.filter((r) => r.id !== o.id)
            .slice(0, 4)
            .map((r) => (
              <OpportunityCard
                key={r.id}
                opp={r}
                flag={countries.data?.find((c) => c.code === r.countryCode)?.flag}
              />
            ))}
        </div>
        <div className="text-center mt-6">
          <Link href="/opportunities">
            <Button variant="outline">{t("view_all")}</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

      
        
