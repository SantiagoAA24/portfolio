import { getTranslations } from "next-intl/server";
import { PERSON } from "@/lib/site";

export async function Footer() {
  const t = await getTranslations("Footer");

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <span>{t("copyright", { name: PERSON.fullName })}</span>
        <span>
          {PERSON.location} · {PERSON.timezone}
        </span>
      </div>
    </footer>
  );
}
