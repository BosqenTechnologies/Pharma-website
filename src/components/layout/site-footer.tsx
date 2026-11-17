import Link from 'next/link';
import { site, shared } from '@/config/site';
import { navigation } from '@/config/navigation';
import { expertise } from '@/content/expertise';
import { insights } from '@/content/insights';
import { Brand } from './site-header';
export function SiteFooter() { return <footer className="site-footer"><div className="container"><div className="footer-grid"><div className="footer-brand"><Brand /><p>{site.description}</p></div><div><h3>{shared.footer.navigation}</h3>{navigation.map(n => <Link key={n.href} href={n.href}>{n.label}</Link>)}</div><div><h3>{shared.footer.expertise}</h3>{expertise.slice(0, 4).map(e => <Link key={e.id} href={`/expertise#${e.id}`}>{e.title}</Link>)}</div><div><h3>{shared.footer.research}</h3>{insights.map(e => <Link key={e.id} href={`/insights#${e.id}`}>{e.topic}</Link>)}<h3 className="footer-contact">{shared.footer.contact}</h3>{[site.email, site.phone, site.address].filter(Boolean).map(v => <p key={v}>{v}</p>)}{site.socials.map(s => <a key={s.href} href={s.href}>{s.label}</a>)}</div></div><div className="footer-bottom"><span>© {shared.copyrightYear} {site.copyrightName}. {shared.footer.legal}</span><span>{shared.prototype}</span></div></div></footer>; }
