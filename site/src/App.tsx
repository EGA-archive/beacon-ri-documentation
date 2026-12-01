import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { pages } from "./content/pages";
import DocPage from "./components/DocPage/DocPage";
import Layout from "./components/Layout/Layout";
import SiteMap from "./components/SiteMap/SiteMap";

/** One route per content file, the Sitemap, and a "not found" page. */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {pages.map((page) => (
          <Route key={page.path} path={page.path} element={<DocPage page={page} />} />
        ))}
        <Route path="/sitemap" element={<SiteMap />} />
        <Route
          path="*"
          element={
            <Layout>
              <h1>Page not found</h1>
              <p>
                This page doesn’t exist (yet). Go to the <Link to="/resources">Resources</Link> page.
              </p>
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
