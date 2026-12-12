// Declarative routes: router.get("/courses/:id", handler). Params match one path segment.
export function createRouter() {
  const routes = [];
  const add = (methods) => (pattern, handler) => {
    const keys = [];
    const source = pattern.replace(/:(\w+)/g, (_, key) => {
      keys.push(key);
      return "([^/]+)";
    });
    routes.push({ methods, regex: new RegExp(`^${source}$`), keys, handler });
  };
  return {
    get: add(["GET", "HEAD"]),
    post: add(["POST"]),
    any: add(["GET", "HEAD", "POST"]),
    match(method, pathname) {
      for (const route of routes) {
        if (!route.methods.includes(method)) continue;
        const found = route.regex.exec(pathname);
        if (!found) continue;
        try {
          const params = Object.fromEntries(route.keys.map((key, index) => [key, decodeURIComponent(found[index + 1])]));
          return { handler: route.handler, params };
        } catch {
          return null;
        }
      }
      return null;
    },
  };
}
