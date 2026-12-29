import { site } from "@/config/site";

const linkClass = "rounded-sm underline decoration-brand-foreground/40 underline-offset-4 outline-none hover:decoration-brand-foreground focus-visible:ring-[3px] focus-visible:ring-white";

export const Footer = () => {
    return (
        <footer className="bg-brand text-brand-foreground">
            {/* Cheddar escorrendo na borda */}
            <div aria-hidden="true" className="h-[72px] bg-[url(/queijo.svg)] bg-repeat-x" />

            <div className="mx-auto max-w-6xl px-4 pt-8 pb-8 sm:px-6 lg:pt-10">
                <div className="grid gap-10 md:grid-cols-[1fr_1.3fr_1.2fr] md:gap-8 lg:grid-cols-[1.4fr_1fr_1.2fr_1.1fr]">
                    <p className="font-display text-4xl leading-none md:max-lg:col-span-3">{site.name}</p>

                    <div>
                        <h2 className="mb-2 font-bold">Endereço</h2>
                        <address className="not-italic">
                            {site.address.map(line => <div key={line}>{line}</div>)}
                        </address>
                    </div>

                    <div>
                        <h2 className="mb-2 font-bold">Horário</h2>
                        <dl>
                            {site.hours.map(item => (
                                <div key={item.days} className="flex max-w-64 justify-between gap-4">
                                    <dt className="whitespace-nowrap">{item.days}</dt>
                                    <dd className="whitespace-nowrap">{item.time}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <div>
                        <h2 className="mb-2 font-bold">Contato</h2>
                        <ul className="space-y-1">
                            {site.contacts.map(item => (
                                <li key={item.label} className="whitespace-nowrap">
                                    {item.href
                                        ? <a href={item.href} target="_blank" rel="noopener noreferrer" className={linkClass}>{item.label}</a>
                                        : item.label}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-12 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-white/25 pt-5 text-sm">
                    <p>© {new Date().getFullYear()} {site.name}</p>
                    <p>Feito com 🧡 GilvanWeb</p>
                </div>
            </div>
        </footer>
    );
}
