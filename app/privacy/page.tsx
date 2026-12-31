import { Page } from "../ui";
import { site } from "../site";
export default function P() {
  return (<Page title="Privacy Policy" intro="This policy is being finalised."><p>For questions, email <a className="text-blue underline" href={`mailto:${site.email}`}>{site.email}</a>.</p></Page>);
}
export const metadata = { title: "Privacy Policy" };
