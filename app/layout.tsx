import type { Metadata } from "next";
import { url } from "@/components/site";
import Interactions from "@/components/Interactions";
import "@fontsource/poppins/latin-300.css";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/poppins/latin-700.css";

export const metadata: Metadata = {
  title: {
    default: "Saap · Hanzlla Soomro",
    template: "%s | Saap · Hanzlla Soomro",
  },
  description:
    "Explore web development, mobile apps, interface design and data projects by Hanzlla Soomro. See the work or get in touch about a project.",
  icons: { icon: url("/assets/images/logo/mark.svg") },
};
const styles = [
  "fonts/fontawesome/css/all.min",
  "fonts/flaticon/flaticon",
  "vendor/bootstrap/css/bootstrap.min",
  "vendor/magnific-popup/dist/magnific-popup",
  "vendor/slick/slick",
  "vendor/aos/aos",
  "css/default",
  "css/style",
  "css/responsive",
  "css/site",
];
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {styles.map((s) => (
          <link key={s} rel="stylesheet" href={url("/assets/" + s + ".css")} />
        ))}
      </head>
      <body id="top">
        {children}
        <Interactions />
      </body>
    </html>
  );
}
