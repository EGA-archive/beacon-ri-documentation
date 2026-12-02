import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Icon from "../Icon/Icon";
import SignupForm from "./SignupForm";
import styles from "./SignupForm.module.css";

/** Links to this anchor open the pop-up (banner button, Resources, PI Introduction). */
export const SIGNUP_ANCHOR = "get-notified";

/**
 * "Get notified at release" as a pop-up: it opens whenever the address ends in
 * #get-notified, and closing it removes the anchor so the button works again.
 */
export default function SignupDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const sync = () => {
      const wanted = window.location.hash === `#${SIGNUP_ANCHOR}`;
      if (wanted && !dialog.open) dialog.showModal();
      if (!wanted && dialog.open) dialog.close();
    };
    sync();
    // Plain links to "#get-notified" change only the hash.
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [location]);

  const onClose = () => {
    if (window.location.hash === `#${SIGNUP_ANCHOR}`) {
      navigate({ pathname: location.pathname, search: location.search }, { replace: true, preventScrollReset: true });
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="signup-title"
      onClose={onClose}
      // A click on the dimmed backdrop (outside the box) closes it.
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      <div className={styles.dialogBox}>
        <div className={styles.dialogHead}>
          {/* Focus starts on the title, not on the close button. */}
          <h2 id="signup-title" className={styles.dialogTitle} tabIndex={-1} autoFocus>
            Stay updated with Beacon
          </h2>
          <button type="button" className={styles.closeButton} aria-label="Close" onClick={() => dialogRef.current?.close()}>
            <Icon name="close" size={20} />
          </button>
        </div>
        <SignupForm onSubmitted={() => dialogRef.current?.close()} />
      </div>
    </dialog>
  );
}
