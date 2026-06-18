import { getTranslations } from "next-intl/server";

const DepartmentsPage = async () => {
  const t = await getTranslations("hr");

  return (
    <div className="p-6">
      <h1 className="text-lg font-semibold text-foreground">{t("bu")}</h1>
      <p className="mt-1 text-sm text-muted-foreground">{t("title")}</p>
    </div>
  );
};

export default DepartmentsPage;
