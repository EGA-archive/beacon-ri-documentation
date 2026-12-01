import { useEffect } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { redirectTarget } from "../../content/redirects";

/** The route for an old address that moved (see content/redirects.ts). */
export function Redirect() {
  const { pathname, search, hash } = useLocation();
  return <Navigate to={redirectTarget(pathname, search, hash) ?? "/"} replace />;
}

/**
 * On a page that still exists, an old #section that moved to another page
 * (e.g. /ui-configuration-file#login-settings) sends the reader there.
 */
export function useMovedAnchor() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    const target = hash && redirectTarget(pathname, search, hash);
    if (target) navigate(target, { replace: true });
  }, [pathname, search, hash, navigate]);
}
