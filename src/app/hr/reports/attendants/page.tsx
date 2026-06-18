import { getTranslations } from "next-intl/server";

const AttendancesPage = async () => {
  const t = await getTranslations("hr");

  return (
    <div className="p-6">
      <h1 className="text-lg font-semibold text-foreground">
        {t("attendants")}
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">{t("reports")}</p>
    </div>
  );
};

export default AttendancesPage;
