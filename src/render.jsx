import { renderToStaticMarkup } from "react-dom/server";
import Layout from "./components/Layout.jsx";
import routes from "./routes.js";
import ProjectPage from "./components/ProjectPage.jsx";

/* Build-time only: every route becomes a static HTML file. No React ships to the browser. */
export const render = (assets) =>
  routes.map((route) => ({
    path: route.path,
    html:
      "<!DOCTYPE html>" +
      renderToStaticMarkup(
        <Layout route={route} assets={assets}>
          {route.Page ? (
            <route.Page />
          ) : (
            <ProjectPage lang={route.lang} slug={route.project} />
          )}
        </Layout>,
      ),
  }));
