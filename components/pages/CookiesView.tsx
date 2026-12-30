import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { CONTACT } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export function CookiesView({ locale = "uk" }: { locale?: Locale }) {
  return locale === "en" ? <CookiesEn /> : <CookiesUk />;
}

function CookiesUk() {
  return (
    <LegalPage
      label="Cookies"
      crumb="Cookies"
      lines={[{ t: "Політика" }, { t: "cookies", dim: true }]}
      updated="23 грудня 2026"
    >
      <p>
        Cookies — це невеликі файли, які сайт зберігає у вашому браузері. Ми намагаємося обходитися без них, тому на сайті{" "}
        <strong>vektra.agency</strong> їх майже немає.
      </p>

      <h2>Що ми не використовуємо</h2>
      <p>
        На публічних сторінках сайту немає рекламних cookies, пікселів соцмереж, Google Analytics чи інших сторонніх
        лічильників. Тому сайт і не показує банер зі згодою на cookies.
      </p>

      <h2>Що ми використовуємо</h2>
      <h3>Сховище сесії браузера</h3>
      <p>
        Щоб не рахувати одне відвідування двічі, коли ви оновлюєте сторінку, сайт тимчасово зберігає час останнього перегляду
        сторінки в сесійному сховищі браузера (sessionStorage). Ці дані не передаються нам і зникають, коли ви закриваєте
        вкладку.
      </p>
      <h3>Технічна cookie адмін-панелі</h3>
      <p>
        Cookie <code>vektra_admin_session</code> встановлюється тільки після входу в адмін-панель сайту і потрібна, щоб
        команда Vektra залишалася авторизованою. Відвідувачам сайту вона не встановлюється.
      </p>

      <h2>Як керувати cookies</h2>
      <p>
        Ви можете переглянути й видалити cookies та дані сайтів у налаштуваннях свого браузера. Сайт працюватиме й без них.
      </p>

      <h2>Статистика відвідувань</h2>
      <p>
        Статистику відвідувань сайт рахує на сервері, без cookies. Що саме записується і скільки зберігається, описано в{" "}
        <Link href="/privacy">Політиці конфіденційності</Link>. Питання — на{" "}
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
      </p>
    </LegalPage>
  );
}

function CookiesEn() {
  return (
    <LegalPage
      locale="en"
      label="Cookies"
      crumb="Cookies"
      lines={[{ t: "Cookie" }, { t: "policy", dim: true }]}
      updated="30 December 2026"
    >
      <p>
        Cookies are small files a website saves in your browser. We try to do without them, so <strong>vektra.agency</strong> has
        almost none.
      </p>

      <h2>What we don’t use</h2>
      <p>
        The public pages have no advertising cookies, social media pixels, Google Analytics or other third-party trackers. That is
        why the site shows no cookie consent banner.
      </p>

      <h2>What we use</h2>
      <h3>Browser session storage</h3>
      <p>
        To avoid counting one visit twice when you refresh a page, the site may temporarily keep the time of your last view in the
        browser’s session storage (sessionStorage). This data is not sent to us and disappears when you close the tab.
      </p>
      <h3>Admin panel cookie</h3>
      <p>
        The <code>vektra_admin_session</code> cookie is set only after signing in to the site’s admin panel and keeps the Vektra
        team signed in. Visitors never receive it.
      </p>

      <h2>How to manage cookies</h2>
      <p>You can view and delete cookies and site data in your browser settings. The site works without them.</p>

      <h2>Visit statistics</h2>
      <p>
        The site counts visits on the server, without cookies. What is recorded and for how long is described in the{" "}
        <Link href="/en/privacy">Privacy Policy</Link>. Questions: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
      </p>
    </LegalPage>
  );
}
