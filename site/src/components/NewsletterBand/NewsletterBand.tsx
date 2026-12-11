import { useState, type FormEvent } from "react";
import { SIGNUP } from "../../content/signup";
import styles from "./NewsletterBand.module.css";

/**
 * "Stay updated with Beacon" at the bottom of the home page (design: Beacon
 * Overview, section 8, 2026-12-10). The same Mailchimp list and topics as the
 * sign-up pop-up (content/signup.ts); Mailchimp's confirmation opens in a new tab.
 * The email is checked before sending: if it's empty or not an address, a short
 * message shows under the box and nothing is sent (team, 2026-12-11).
 */
// Something@something.something, no spaces: stricter than the browser's own
// check, which accepts "name@host" without a dot.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function emailError(value: string): string | undefined {
  const email = value.trim();
  if (!email) return "Please enter your email address.";
  if (!EMAIL.test(email)) return "Please enter a valid email address, e.g. name@example.org.";
  return undefined;
}

export default function NewsletterBand({ id }: { id?: string }) {
  const [security, product] = SIGNUP.topics;
  const [error, setError] = useState<string>();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    const input = event.currentTarget.elements.namedItem("EMAIL") as HTMLInputElement;
    const problem = emailError(input.value);
    setError(problem);
    if (problem) {
      event.preventDefault();
      input.focus();
    } else {
      input.value = input.value.trim();
    }
  };
  return (
    <section id={id} className={styles.band}>
      {/* noValidate: our own message replaces the browser's pop-up bubble */}
      <form className={styles.card} action={SIGNUP.action} method="post" target="_blank" rel="noopener" noValidate onSubmit={onSubmit}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>Beacon news</p>
          <h2 className={styles.title}>Stay updated with Beacon</h2>
          <img className={styles.illustration} src="/images/home/letter-newsletter.png" alt="" width={83} height={78} />
          <p className={styles.text}>Get important security alerts and/or product updates.</p>
        </div>

        <fieldset className={styles.topics}>
          <legend className={styles.step}>1. What would you like to receive?</legend>
          <label className={styles.topic}>
            <input className={styles.securityBox} type="checkbox" name={security.name} value={security.value} />
            <span>
              <span className={styles.topicTitle}>
                Security and critical updates <span className={`${styles.pill} ${styles.security}`}>As needed</span>
              </span>
              <span className={styles.topicText}>Security vulnerabilities, active incidents, urgent patches.</span>
            </span>
          </label>
          <label className={styles.topic}>
            <input className={styles.productBox} type="checkbox" name={product.name} value={product.value} />
            <span>
              <span className={styles.topicTitle}>
                Product updates and releases <span className={`${styles.pill} ${styles.product}`}>Up to monthly *</span>
              </span>
              <span className={styles.topicText}>Major releases, new features, significant improvements.</span>
            </span>
          </label>
          <p className={styles.footnote}>* When available, with a max. frequency of once per month.</p>
        </fieldset>

        <div className={styles.subscribe}>
          <label className={styles.step} htmlFor="newsletter-email">
            2. Add your email and subscribe!
          </label>
          <input
            className={styles.email}
            id="newsletter-email"
            type="email"
            name="EMAIL"
            placeholder="Enter your email"
            autoComplete="email"
            required
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "newsletter-email-error" : undefined}
            // The message goes as soon as the address is fixed, or the box is
            // emptied (it comes back only on Subscribe)
            onChange={(e) => error && setError(e.target.value.trim() ? emailError(e.target.value) : undefined)}
          />
          <p id="newsletter-email-error" className={styles.error} aria-live="polite">
            {error}
          </p>
          <input type="hidden" name="tags" value={SIGNUP.tags} />
          {/* Spam protection from Mailchimp: do not remove */}
          <div className={styles.trap} aria-hidden="true">
            <input type="text" name={SIGNUP.honeypot} tabIndex={-1} defaultValue="" autoComplete="off" />
          </div>
          <button className={styles.submit} type="submit">
            Subscribe<span className="visually-hidden"> (opens in a new tab)</span>
          </button>
        </div>
      </form>
    </section>
  );
}
