import { permanentRedirect } from "next/navigation";
import { buildAbsoluteLocalizedUrl, getRequestLocale } from "@/lib/seo";

export default async function FunFireRedirectPage() {
  const locale = await getRequestLocale();
  permanentRedirect(buildAbsoluteLocalizedUrl("/firefun", locale));
}
