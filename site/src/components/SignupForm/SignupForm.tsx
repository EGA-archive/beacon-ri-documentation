import { SIGNUP } from "../../content/signup";
import styles from "./SignupForm.module.css";

/**
 * The Beacon sign-up ("Stay updated with Beacon"), posting to the Mailchimp
 * list in content/signup.ts. Mailchimp's confirmation page opens in a new tab.
 * Shown in SignupDialog; its title is the dialog's heading.
 */
export default function SignupForm({ onSubmitted }: { onSubmitted?: () => void }) {
  return (
    <form className={styles.form} action={SIGNUP.action} method="post" target="_blank" rel="noopener" onSubmit={() => onSubmitted?.()}>
      <p className={styles.intro}>Get important security alerts, product updates and news from the Beacon ecosystem.</p>

      <fieldset className={styles.topics}>
        <legend className={styles.step}>1. What would you like to receive?</legend>
        {SIGNUP.topics.map((topic) => (
          <label key={topic.name} className={styles.topic}>
            <input type="checkbox" name={topic.name} value={topic.value} />
            <span>{topic.label}</span>
          </label>
        ))}
      </fieldset>

      <hr className={styles.rule} />

      <label className={styles.step} htmlFor="signup-email">
        2. Your email
      </label>
      <input
        className={styles.email}
        id="signup-email"
        type="email"
        name="EMAIL"
        placeholder="name@organisation.org"
        autoComplete="email"
        required
      />

      <input type="hidden" name="tags" value={SIGNUP.tags} />
      {/* Spam protection from Mailchimp: do not remove */}
      <div className={styles.trap} aria-hidden="true">
        <input type="text" name={SIGNUP.honeypot} tabIndex={-1} defaultValue="" autoComplete="off" />
      </div>

      <button className={styles.submit} type="submit">
        Subscribe<span className="visually-hidden"> (opens in a new tab)</span>
      </button>
      <p className={styles.footnote}>You can update your preferences or unsubscribe at any time.</p>
    </form>
  );
}
