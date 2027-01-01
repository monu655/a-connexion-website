import Policy from "../policy";
export const metadata = { title: "Privacy Policy" };
export default function P() {
  return <Policy title="Privacy Policy" sections={[
    ["What we collect", ["Enquiry and proposal forms: name, company, email, phone, country, service required and message.", "Chat box: name, email, phone (optional) and message.", "Job applications: see our Candidate Data Policy.", "Technical data such as IP address may be processed by our hosting provider, and to limit repeated form submissions."]],
    ["Why we use it", ["To reply to you, prepare proposals, provide our services, keep the website secure and meet legal duties. We do not sell personal data."]],
    ["Who processes it", ["Our staff, and service providers that host the website, store the database and deliver email. The contact page shows a Google Map and the site loads Google Fonts, so Google may receive your IP address. Providers may process data outside your country.", "We may also disclose data where the law requires it."]],
    ["Cookies", ["Public pages do not use advertising or analytics cookies set by us. The admin area uses a login cookie. Embedded Google Maps may set its own cookies."]],
    ["How long we keep it", ["Only as long as needed for the purpose it was collected or as the law requires. You can ask us to delete it sooner."]],
    ["Your rights", ["You may ask to see, correct or delete your data, or withdraw consent, by emailing us. Depending on where you live you may have further rights, including complaining to your data protection authority."]],
    ["Security", ["We use access controls and encrypted connections. No system is completely secure."]],
  ]} />;
}
