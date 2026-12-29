export function Page({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (<main>
    <div className="bg-pale"><div className="wrap py-10"><h1 className="text-4xl">{title}</h1><div className="mt-2 h-1 w-20 rounded bg-brand" /><p className="mt-3 max-w-2xl">{intro}</p></div></div>
    <div className="wrap py-8">{children}</div>
  </main>);
}
export const card = "rounded-2xl bg-white p-5 shadow-md";
