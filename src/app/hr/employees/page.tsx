import { getTranslations } from "next-intl/server";

export default async function EmployeesPage() {
  const t = await getTranslations("hr");

  return (
    <div className="p-6">
      <h1 className="text-lg font-semibold text-foreground">{t("employees")}</h1>
      <p className="mt-1 text-sm text-muted-foreground">{t("title")}</p>
    </div>
  );
}
