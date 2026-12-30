import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { CONTACT } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export function PrivacyView({ locale = "uk" }: { locale?: Locale }) {
  return locale === "en" ? <PrivacyEn /> : <PrivacyUk />;
}

function PrivacyUk() {
  return (
    <LegalPage
      label="Privacy Policy"
      crumb="Політика конфіденційності"
      lines={[{ t: "Політика" }, { t: "конфіденційності", dim: true }]}
      updated="23 грудня 2026"
    >
      <p>
        Ця політика пояснює, які дані збирає сайт <strong>vektra.agency</strong> (далі — «сайт»), навіщо вони потрібні і що
        з ними відбувається. Власник сайту — Vektra Agency (далі — «ми»). З питань щодо даних пишіть на{" "}
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
      </p>

      <h2>Які дані ми отримуємо</h2>
      <h3>Заявка з форми</h3>
      <p>
        Коли ви надсилаєте заявку, ми отримуємо дані, які ви самі вказали: ім’я, контакт для зв’язку (телефон, email або
        месенджер), обрані послуги, бюджет, якщо ви його вказали, і текст повідомлення.
      </p>
      <h3>Статистика відвідувань</h3>
      <p>
        Щоб розуміти, які сторінки читають, сайт записує відвідування: адресу сторінки, дату й час, тип пристрою, браузер,
        країну, домен сайту, з якого ви перейшли, та IP-адресу. Щоб рахувати унікальних відвідувачів, з IP-адреси й даних
        браузера обчислюється хеш — ідентифікатор, з якого не можна відновити ці дані. Ці записи автоматично видаляються через 30 днів.
      </p>
      <h3>Листування</h3>
      <p>
        Якщо ви пишете нам у Telegram, WhatsApp, Instagram чи на email, ми бачимо дані, які показує відповідний сервіс, і
        зміст листування.
      </p>

      <h2>Навіщо ми їх використовуємо</h2>
      <ul>
        <li>щоб відповісти на заявку, обговорити проєкт і підготувати пропозицію;</li>
        <li>щоб виконувати домовленості з клієнтами;</li>
        <li>щоб бачити загальну статистику відвідувань і покращувати сайт;</li>
        <li>щоб захищати сайт від спаму й зловживань (наприклад, обмежувати кількість заявок з однієї адреси).</li>
      </ul>
      <p>Ми не продаємо дані, не передаємо їх рекламним мережам і не надсилаємо розсилок без вашої згоди.</p>

      <h2>Де зберігаються дані</h2>
      <ul>
        <li>
          <strong>Заявки</strong> надходять нашій команді в Telegram і в базі даних сайту не зберігаються.
        </li>
        <li>
          <strong>Статистика відвідувань</strong> зберігається в базі даних сайту (Neon) протягом 30 днів.
        </li>
        <li>
          <strong>Сайт</strong> працює на хостингу Vercel. Як і будь-який хостинг, Vercel обробляє технічні дані запитів,
          щоб сайт відкривався.
        </li>
      </ul>
      <p>Сервери цих провайдерів можуть розташовуватися за межами України.</p>

      <h2>Скільки ми зберігаємо дані</h2>
      <p>
        Статистику відвідувань — 30 днів. Заявки й листування — стільки, скільки потрібно для роботи над проєктом і
        подальшої підтримки, або доки ви не попросите їх видалити.
      </p>

      <h2>Ваші права</h2>
      <p>
        Ви можете дізнатися, які ваші дані в нас є, попросити виправити або видалити їх, а також відкликати згоду на
        обробку. Напишіть на <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>, і ми відповімо протягом 30 днів.
      </p>

      <h2>Cookies</h2>
      <p>
        Публічні сторінки сайту не встановлюють рекламних чи аналітичних cookies. Докладніше — на сторінці{" "}
        <Link href="/cookies">Cookies</Link>.
      </p>

      <h2>Зміни політики</h2>
      <p>Якщо ми змінимо цю політику, нова версія з’явиться на цій сторінці з новою датою оновлення.</p>
    </LegalPage>
  );
}

function PrivacyEn() {
  return (
    <LegalPage
      locale="en"
      label="Privacy Policy"
      crumb="Privacy Policy"
      lines={[{ t: "Privacy" }, { t: "policy", dim: true }]}
      updated="30 December 2026"
    >
      <p>
        This policy explains what data the <strong>vektra.agency</strong> website (“the site”) collects, why we need it and what
        happens to it. The site is run by Vektra Agency (“we”). For any question about your data, write to <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
      </p>

      <h2>What data we receive</h2>
      <h3>Requests from the form</h3>
      <p>
        When you send a request, we receive what you entered: your name, a contact (phone, email or messenger), the services you
        chose, your budget if you gave one, and your message. To limit spam, the server also briefly keeps the IP address a
        request came from in memory and counts requests from it. That address is not written to our database.
      </p>
      <h3>Visit statistics</h3>
      <p>
        To see which pages people read, the site records visits: the page address, date and time, device type, browser, country
        and the domain of the site you came from. On the English pages we do not store your IP address. We use it at the moment of
        the visit, together with browser data, to compute a hash: an identifier that lets us count unique visitors. On the
        Ukrainian pages of the site the IP address is stored as well. All these records are deleted automatically after 30 days.
      </p>
      <h3>Messages</h3>
      <p>
        If you write to us on Telegram, WhatsApp, Instagram or by email, we see the details that service shows and the content of
        the conversation.
      </p>

      <h2>Why we use it</h2>
      <ul>
        <li>to answer your request, discuss the project and prepare a proposal;</li>
        <li>to carry out what we have agreed with clients;</li>
        <li>to see overall visit statistics and improve the site;</li>
        <li>to protect the site from spam and abuse, for example by limiting the number of requests from one address.</li>
      </ul>
      <p>We do not sell data, share it with ad networks or send newsletters without your consent.</p>

      <h2>Where data is stored</h2>
      <ul>
        <li>
          <strong>Requests</strong> reach our team in Telegram and are not stored in the site’s database.
        </li>
        <li>
          <strong>Visit statistics</strong> are stored in the site’s database (Neon) for 30 days.
        </li>
        <li>
          <strong>The site</strong> is hosted on Vercel. Like any hosting provider, Vercel processes technical request data so that
          the site can open.
        </li>
      </ul>
      <p>
        Our team works from Ukraine, and these providers may keep data on servers in other countries, including outside the EU and
        the UK.
      </p>

      <h2>How long we keep it</h2>
      <p>
        Visit statistics: 30 days. Requests and conversations: as long as we need them to work on the project and support it
        afterwards, or until you ask us to delete them.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask what data we hold about you, have it corrected or deleted, object to its use and withdraw your consent. Write
        to <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> and we will reply within 30 days. You can also complain to the data protection authority in your country.
      </p>

      <h2>Cookies</h2>
      <p>
        The public pages of the site set no advertising or analytics cookies. More on the <Link href="/en/cookies">Cookies</Link>{" "}
        page.
      </p>

      <h2>Changes to this policy</h2>
      <p>If we change this policy, the new version will appear on this page with a new date.</p>
    </LegalPage>
  );
}
