import Policy from "../policy";
export const metadata = { title: "Terms & Conditions" };
export default function P() {
  return <Policy title="Terms & Conditions" sections={[
    ["Use of this website", ["By using this website you agree to these terms. Use it lawfully. Do not attempt to disrupt it, gain unauthorised access or submit false or harmful content."]],
    ["Information and services", ["Content is general information and may change. It is not an offer or guarantee. Services are provided only under a separate written agreement."]],
    ["Jobs", ["Listing or applying for a job does not guarantee an interview or employment."]],
    ["Intellectual property", ["The A-CONNEXION name, logo and website content may not be copied or reused without permission."]],
    ["Links and liability", ["We are not responsible for third-party websites. To the extent the law allows, we are not liable for loss arising from use of this website."]],
    ["Governing law", ["These terms are governed by the laws of India, and disputes fall under the courts having jurisdiction in Navi Mumbai."]],
  ]} />;
}
