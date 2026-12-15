import Link from "next/link";
import { NAV_PAGES, getPageChrome } from "../lib/site-content";
import { corporateCopy } from "../content/corporate";

export default function SiteHeader({ locale = "default", activePage = "home", langHref = null }) {
  const chrome = getPageChrome(locale, activePage, langHref);
  const { nav } = corporateCopy(locale);
  const navClass = (href) => (href === chrome.activeHref ? "active" : undefined);

  return (
    <header id="header" className="header d-flex align-items-center fixed-top">
      <div className="container-fluid container-xl position-relative">
        <div className="header-shell d-flex align-items-center justify-content-between">
          <Link href={chrome.logoHref} className="logo d-flex align-items-center">
            <img src="/assets/img/logo.svg?v=20260728" alt="WA+CRAFT logo" className="logo-img" />
          </Link>

          <nav id="navmenu" className="navmenu">
            <ul>
              {NAV_PAGES.map((key) => (
                <li key={key}>
                  <Link href={chrome.navHrefs[key]} className={navClass(chrome.navHrefs[key])}>{nav[key]}</Link>
                </li>
              ))}
              <li>
                <Link href={chrome.contactHref} className={`nav-contact-btn ${navClass(chrome.contactHref) ?? ""}`.trim()}>
                  {nav.contact}
                </Link>
              </li>
              <li><Link href={chrome.langHref} className="lang-switch">{nav.lang}</Link></li>
            </ul>
            <i className="mobile-nav-toggle d-xl-none bi bi-list"></i>
          </nav>
        </div>
      </div>
    </header>
  );
}
