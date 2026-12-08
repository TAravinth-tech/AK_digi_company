// Server entry used only at build time (see scripts/postbuild.mjs) to pre-render every route to HTML.
import { PassThrough } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App.jsx";
import { SeoCollector } from "./components/Seo.jsx";

export function render(url) {
  return new Promise((resolve, reject) => {
    let seo = null;
    const chunks = [];
    const sink = new PassThrough();
    sink.on("data", (c) => chunks.push(c));
    sink.on("end", () => resolve({ html: Buffer.concat(chunks).toString("utf8"), seo }));
    const { pipe } = renderToPipeableStream(
      <SeoCollector.Provider value={(p) => { seo = p; }}>
        <StaticRouter location={url}><App /></StaticRouter>
      </SeoCollector.Provider>,
      { onAllReady() { pipe(sink); }, onShellError: reject, onError: reject }
    );
  });
}
