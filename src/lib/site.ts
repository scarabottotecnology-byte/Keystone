import { alternatePath, localeFromPath } from "@/lib/i18n";

// Endereço público do site. Canonical, og:url, sitemap e dados estruturados
// partem daqui: um link relativo ou de outro domínio no canonical faz o Google
// indexar o endereço errado.
export const SITE_URL = "https://keystone-contabilidade.com";

// WhatsApp comercial no formato 5511999999999. Vazio: nenhum botão aparece.
export const WHATSAPP_NUMBER: string = "5511966198934";

export const AREAS_ATENDIDAS = [
  ...[
    "Santo André",
    "São Bernardo do Campo",
    "São Caetano do Sul",
    "Diadema",
    "Mauá",
    "Ribeirão Pires",
    "Rio Grande da Serra",
  ].map((name) => ({ "@type": "City", name })),
  { "@type": "AdministrativeArea", name: "Grande São Paulo" },
  { "@type": "Country", name: "Brasil" },
];

// Hosts antigos ou alternativos que devem redirecionar (301) para SITE_URL,
// para não haver conteúdo duplicado entre domínios.
export const REDIRECT_HOSTS = ["keystone-phi.vercel.app", "www.keystone-contabilidade.com"];

// Código da tag HTML do Google Search Console (Configurações > Verificação de
// propriedade > Tag HTML: só o valor de content="..."). Vazio = sem a tag.
// Dispensável se a propriedade for verificada por DNS na Hostinger.
export const GOOGLE_SITE_VERIFICATION = "";

// Código do Bing Webmaster Tools (Adicionar site > Tag HTML: só o valor de
// content="..."). Vazio = sem a tag. Dispensável se o site for importado do
// Google Search Console dentro do Bing Webmaster.
export const BING_SITE_VERIFICATION = "";

export const OG_IMAGE = `${SITE_URL}/og-image.png`;

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function canonical(path: string) {
  return { rel: "canonical", href: absoluteUrl(path) };
}

type SeoOptions = {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  noindex?: boolean;
};

/**
 * Cabeçalho de SEO de uma página: title, description, Open Graph e canonical
 * saem juntos, para nenhuma página ficar sem og:url ou herdar o og:title
 * genérico da raiz. Mire em title até 60 caracteres e description entre 120 e
 * 160: acima disso o Google corta no resultado de busca.
 */
export function seo(path: string, o: SeoOptions) {
  const locale = localeFromPath(path);
  const alt = alternatePath(path);
  return {
    meta: [
      { title: o.title },
      { name: "description", content: o.description },
      { property: "og:title", content: o.ogTitle ?? o.title },
      { property: "og:description", content: o.ogDescription ?? o.description },
      { property: "og:url", content: absoluteUrl(path) },
      { property: "og:locale", content: locale === "en" ? "en_US" : "pt_BR" },
      ...(o.noindex ? [{ name: "robots", content: "noindex" }] : []),
    ],
    links: [
      canonical(path),
      // hreflang: diz ao Google qual versão mostrar para quem busca em cada
      // idioma. Só sai quando a página tem par no outro idioma.
      ...(alt
        ? [
            { rel: "alternate", hrefLang: "pt-BR", href: absoluteUrl(alt.pt) },
            { rel: "alternate", hrefLang: "en", href: absoluteUrl(alt.en) },
            { rel: "alternate", hrefLang: "x-default", href: absoluteUrl(alt.pt) },
          ]
        : []),
    ],
  };
}
