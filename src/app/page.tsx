import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "@/components/language-switcher";

const Home = () => {
  const t = useTranslations("common");
  const hr = useTranslations("hr");

  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-1 flex-col items-start justify-center gap-8 px-16 py-32">
        <div className="flex w-full items-center justify-between">
          <span className="text-sm font-medium text-muted-foreground">
            {t("appName")}
          </span>
          <LanguageSwitcher />
        </div>

        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-semibold tracking-tight text-balance">
            {t("tagline")}
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            {hr("title")} · {hr("employees")}
          </p>
        </div>

        <div className="flex flex-wrap gap-3 text-sm font-medium">
          <span className="rounded-md border border-border px-3 py-1.5">
            {t("actions.new")}
          </span>
          <span className="rounded-md border border-border px-3 py-1.5">
            {t("actions.save")}
          </span>
          <span className="rounded-md border border-border px-3 py-1.5">
            {t("actions.search")}
          </span>
        </div>
      </main>
    </div>
  );
};

export default Home;
