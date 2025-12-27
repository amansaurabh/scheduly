import { t } from "@/lib/translations"

export default function Footer() {
  const year = new Date().getFullYear()
  const copyrightText = t("footer.copyright")
  const copyright =
    typeof copyrightText === "string"
      ? copyrightText.replace("{year}", year.toString())
      : `© ${year} Scheduly. All rights reserved.`

  return (
    <footer className="text-center text-slate-500 py-6">
      {copyright}
    </footer>
  )
}

