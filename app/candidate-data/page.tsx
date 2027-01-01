import Policy from "../policy";
export const metadata = { title: "Candidate Data Policy" };
export default function P() {
  return <Policy title="Candidate Data Policy" sections={[
    ["What we collect", ["Your name, email, phone, message, CV, the job applied for, and anything contained in your CV. Please do not include government ID numbers, bank details or other sensitive information."]],
    ["Why we use it", ["To assess your application, contact you and manage recruitment for the role."]],
    ["Who sees it", ["Our recruitment staff and the service providers that host, store and email the data. Where needed for a role, we may share your details with the hiring client, including one outside India, after informing you."]],
    ["How long we keep it", ["As long as needed for recruitment or as the law requires. You can ask us to delete your application and CV at any time."]],
    ["Your rights", ["You may ask to see, correct or delete your data, or withdraw your consent, by emailing us. Withdrawing may mean we cannot continue with your application."]],
    ["Age", ["Applications are for people aged 18 or over."]],
  ]} />;
}
