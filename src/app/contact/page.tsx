import ContactClient from "@/components/contact/ContactClient";
import { getSiteData } from "@/lib/site-data";

export const revalidate = 60;
export const metadata = { title: "Contact | Luxury Fixtures" };

export default async function Contact() {
  return <ContactClient d={await getSiteData()} />;
}
