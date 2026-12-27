import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { REDIRECT_HOSTS, SITE_URL } from "./lib/site";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) {
    return response;
  }

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

// O mesmo código roda no endereço antigo da Vercel e no www. Sem o 301, o
// Google vê três cópias do site e divide a relevância entre elas.
function redirectToCanonicalHost(request: Request): Response | undefined {
  const url = new URL(request.url);
  const host = (request.headers.get("x-forwarded-host") ?? url.host)
    .split(",")[0]
    .trim()
    .toLowerCase();
  if (!REDIRECT_HOSTS.includes(host)) return undefined;
  return Response.redirect(`${SITE_URL}${url.pathname}${url.search}`, 301);
}

// Páginas removidas que ainda podem estar no Google ou em links antigos: o 301
// leva para a página mais próxima em vez de um 404.
const REMOVED_PATHS: Record<string, string> = {
  "/cases": "/metodologias",
  "/ferramentas/login": "/ferramentas",
  "/ferramentas/social": "/ferramentas",
  "/contabilidade-santo-andre": "/contabilidade-online",
};

function redirectRemovedPath(request: Request): Response | undefined {
  const url = new URL(request.url);
  const target = REMOVED_PATHS[url.pathname.replace(/\/+$/, "") || "/"];
  return target ? Response.redirect(`${SITE_URL}${target}`, 301) : undefined;
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const redirect = redirectToCanonicalHost(request) ?? redirectRemovedPath(request);
    if (redirect) return redirect;
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
