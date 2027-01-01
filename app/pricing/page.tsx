import { url, contact } from "@/components/site";
import {
  Header,
  DefaultFooter,
  Breadcrumbs,
  WebsitePricing,
  SupportPricing,
} from "@/components/sections";
export const metadata = { title: "Pricing" };
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Breadcrumbs title="Pricing" label="Pricing" />
        <WebsitePricing />
        <SupportPricing />
      </main>
      <DefaultFooter />
    </>
  );
}
