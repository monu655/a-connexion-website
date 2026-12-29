import { login } from "../actions";
const box = "mt-1 w-full rounded-lg border border-slate-300 p-3";
export default async function Login({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const { e } = await searchParams;
  return (<main className="fixed inset-0 z-50 grid place-items-center overflow-auto bg-gradient-to-br from-navy to-blue p-5">
    <form action={login} className="grid w-full max-w-sm gap-4 rounded-2xl border-t-4 border-brand bg-white p-8 shadow-2xl">
      <img src="/img/logo.png" alt="A-CONNEXION" className="mx-auto h-20" />
      <h1 className="text-center text-2xl">Admin Sign In</h1>
      {e && <p role="alert" className="rounded-lg bg-pale p-3 text-sm text-brand">{e === "wait" ? "Too many attempts. Try again in a minute." : "Wrong username or password."}</p>}
      <label>Username<input name="username" required autoComplete="username" className={box} /></label>
      <label>Password<input name="password" type="password" required autoComplete="current-password" className={box} /></label>
      <button className="btn bg-navy text-white">Sign In</button>
    </form></main>);
}
