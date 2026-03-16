import 'piccolore';
import { p as decodeKey } from './chunks/astro/server_DvjbA6nf.mjs';
import 'clsx';
import { N as NOOP_MIDDLEWARE_FN } from './chunks/astro-designed-error-pages_Cjvgz0M3.mjs';
import 'es-module-lexer';

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///C:/Users/xenaj/Documents/bonnie-gordon-website/","cacheDir":"file:///C:/Users/xenaj/Documents/bonnie-gordon-website/node_modules/.astro/","outDir":"file:///C:/Users/xenaj/Documents/bonnie-gordon-website/dist/","srcDir":"file:///C:/Users/xenaj/Documents/bonnie-gordon-website/src/","publicDir":"file:///C:/Users/xenaj/Documents/bonnie-gordon-website/public/","buildClientDir":"file:///C:/Users/xenaj/Documents/bonnie-gordon-website/dist/client/","buildServerDir":"file:///C:/Users/xenaj/Documents/bonnie-gordon-website/dist/server/","adapterName":"@astrojs/vercel","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"page","component":"_server-islands.astro","params":["name"],"segments":[[{"content":"_server-islands","dynamic":false,"spread":false}],[{"content":"name","dynamic":true,"spread":false}]],"pattern":"^\\/_server-islands\\/([^/]+?)\\/?$","prerender":false,"isIndex":false,"fallbackRoutes":[],"route":"/_server-islands/[name]","origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"actress/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/actress","isIndex":false,"type":"page","pattern":"^\\/actress\\/?$","segments":[[{"content":"actress","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/actress.astro","pathname":"/actress","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"appearances/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/appearances","isIndex":false,"type":"page","pattern":"^\\/appearances\\/?$","segments":[[{"content":"appearances","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/appearances.astro","pathname":"/appearances","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"gamer/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/gamer","isIndex":false,"type":"page","pattern":"^\\/gamer\\/?$","segments":[[{"content":"gamer","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/gamer.astro","pathname":"/gamer","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"singer/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/singer","isIndex":false,"type":"page","pattern":"^\\/singer\\/?$","segments":[[{"content":"singer","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/singer.astro","pathname":"/singer","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"endpoint","isIndex":false,"route":"/_image","pattern":"^\\/_image\\/?$","segments":[[{"content":"_image","dynamic":false,"spread":false}]],"params":[],"component":"node_modules/astro/dist/assets/endpoint/generic.js","pathname":"/_image","prerender":false,"fallbackRoutes":[],"origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"endpoint","isIndex":false,"route":"/api/keystatic/[...params]","pattern":"^\\/api\\/keystatic(?:\\/(.*?))?\\/?$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"keystatic","dynamic":false,"spread":false}],[{"content":"...params","dynamic":true,"spread":true}]],"params":["...params"],"component":"node_modules/@keystatic/astro/internal/keystatic-api.js","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"external","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"page","isIndex":false,"route":"/keystatic/[...params]","pattern":"^\\/keystatic(?:\\/(.*?))?\\/?$","segments":[[{"content":"keystatic","dynamic":false,"spread":false}],[{"content":"...params","dynamic":true,"spread":true}]],"params":["...params"],"component":"node_modules/@keystatic/astro/internal/keystatic-astro-page.astro","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"external","_meta":{"trailingSlash":"ignore"}}}],"base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["C:/Users/xenaj/Documents/bonnie-gordon-website/src/pages/actress.astro",{"propagation":"none","containsHead":true}],["C:/Users/xenaj/Documents/bonnie-gordon-website/src/pages/appearances.astro",{"propagation":"none","containsHead":true}],["C:/Users/xenaj/Documents/bonnie-gordon-website/src/pages/gamer.astro",{"propagation":"none","containsHead":true}],["C:/Users/xenaj/Documents/bonnie-gordon-website/src/pages/index.astro",{"propagation":"none","containsHead":true}],["C:/Users/xenaj/Documents/bonnie-gordon-website/src/pages/singer.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000noop-middleware":"_noop-middleware.mjs","\u0000virtual:astro:actions/noop-entrypoint":"noop-entrypoint.mjs","\u0000@astro-page:src/pages/actress@_@astro":"pages/actress.astro.mjs","\u0000@astro-page:node_modules/@keystatic/astro/internal/keystatic-api@_@js":"pages/api/keystatic/_---params_.astro.mjs","\u0000@astro-page:src/pages/appearances@_@astro":"pages/appearances.astro.mjs","\u0000@astro-page:src/pages/gamer@_@astro":"pages/gamer.astro.mjs","\u0000@astro-page:node_modules/@keystatic/astro/internal/keystatic-astro-page@_@astro":"pages/keystatic/_---params_.astro.mjs","\u0000@astro-page:src/pages/singer@_@astro":"pages/singer.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astrojs-ssr-virtual-entry":"entry.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000@astro-page:node_modules/astro/dist/assets/endpoint/generic@_@js":"pages/_image.astro.mjs","\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","\u0000@astrojs-manifest":"manifest_CWcySsxw.mjs","C:/Users/xenaj/Documents/bonnie-gordon-website/node_modules/astro/dist/assets/services/sharp.js":"chunks/sharp_B4ahGPmu.mjs","C:/Users/xenaj/Documents/bonnie-gordon-website/node_modules/@keystatic/astro/internal/keystatic-page.js":"_astro/keystatic-page.Dei5Sv_7.js","@astrojs/react/client.js":"_astro/client.BJGBxOWp.js","C:/Users/xenaj/Documents/bonnie-gordon-website/src/components/HeroMain.astro?astro&type=script&index=0&lang.ts":"_astro/HeroMain.astro_astro_type_script_index_0_lang.qRZrld3M.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[],"assets":["/_astro/actress.DQwuDgJC.css","/favicon.ico","/favicon.svg","/images/actress-hero.webp","/images/b-act-ext.png","/images/b-game-ext.png","/images/b-sing-ext.png","/images/bonnie-gordon-logo-dk.png","/images/bonnie-gordon-logo.png","/images/con-artist-cover.webp","/images/gamer-hero.webp","/images/singer-hero.webp","/_astro/client.BJGBxOWp.js","/_astro/HeroMain.astro_astro_type_script_index_0_lang.qRZrld3M.js","/_astro/index.BbrLBU_f.js","/_astro/keystatic-page.Dei5Sv_7.js","/images/conventions/keycon/logo.png","/images/conventions/radiant-rose-garden/logo.webp","/images/conventions/shore-leave/logo.webp","/images/conventions/star-trek-las-vegas/logo.jpg","/images/conventions/station-unity-con/logo.png","/images/conventions/trek-long-island/logo.png","/images/conventions/trekfest/logo.webp","/actress/index.html","/appearances/index.html","/gamer/index.html","/singer/index.html","/index.html"],"buildFormat":"directory","checkOrigin":true,"allowedDomains":[],"serverIslandNameMap":[],"key":"ytsMXDOwkDF24UKY/GZTlUr1aIfMhHUWBaN3vodU4Vs="});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = null;

export { manifest };
