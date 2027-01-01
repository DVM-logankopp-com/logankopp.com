export default {
  async fetch(request, env) {
    const assetResponse = await env.ASSETS.fetch(request);
    if (assetResponse.status !== 404) {
      return assetResponse;
    }

    const body = await assetResponse.clone().text();
    if (body.includes('id="main"') && body.includes("Skip to main content")) {
      return assetResponse;
    }

    const notFoundPage = await env.ASSETS.fetch(new URL("/404.html", request.url));
    const headers = new Headers(notFoundPage.headers);
    headers.set("content-type", "text/html; charset=utf-8");
    return new Response(notFoundPage.body, {
      status: 404,
      headers,
    });
  },
};
