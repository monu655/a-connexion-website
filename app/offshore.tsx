import Link from "next/link";
import { card } from "./ui";
const duties = ["Recruitment & Candidate Selection","Employee Payroll & Salary Processing","Attendance & Leave Management","HR Administration & Employee Grievances","Performance Monitoring & Reporting","Day-to-Day Workforce Coordination"];
const benefits = [["No Recruitment Hassles","We handle sourcing, screening, selection and hiring."],["Reduced Administrative Burden","No need to independently manage employee payroll, attendance and HR administration."],["Cost-Effective Workforce","Build offshore teams without taking on the full infrastructure and administrative responsibilities of managing a local workforce."],["Faster Team Expansion","Recruit and deploy professionals as your business requirements grow."],["Complete Workforce Support","One dedicated partner to manage employee-related administration."],["Direct Operational Control","Your recruited professionals work on your projects and follow your business processes and reporting structure."]];
export default function Offshore() {
  return (<>
    <h2 className="mb-4 mt-10 text-2xl">Our Responsibilities</h2>
    <p className="mb-4">We recruit and deploy qualified professionals according to your business requirements. <b>Employees remain on A-CONNEXION’s payroll</b> while working directly on your projects under your operational direction.</p>
    <ul className="grid gap-3 sm:grid-cols-3">{duties.map(d => <li key={d} className={`${card} font-semibold`}><span className="text-blue">✔</span> {d}</li>)}</ul>
    <h2 className="mb-4 mt-10 text-2xl">Benefits for International Clients</h2>
    <ol className="grid gap-4 md:grid-cols-3">{benefits.map(([t,d],i) => <li key={t} className={`${card} transition hover:-translate-y-1`}><b className="text-2xl text-brand">{i+1}</b><h3 className="text-lg">{t}</h3><p>{d}</p></li>)}</ol>
    <div className="mt-8 rounded-2xl bg-navy p-8 text-center text-white">
      <p>We provide a complete workforce management partnership, allowing international organisations to access skilled talent while simplifying recruitment, payroll and employee administration.</p>
      <p className="my-4 text-2xl font-extrabold">You Manage Your Projects. We Recruit, Employ &amp; Manage Your Workforce.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="?type=Requirement#enquiry" className="btn bg-brand">Discuss Your Staffing Requirements</Link>
        <Link href="?type=Callback%20request#enquiry" className="btn bg-white text-navy">Request a Callback</Link>
      </div>
    </div>
  </>);
}
