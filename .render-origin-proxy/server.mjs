import http from "node:http";

const ORIGIN = "https://amirmotefaker-recovery-pr113.amotef.workers.dev";

const server = http.createServer(async (req, res) => {
  try {
    const target = new URL(req.url || "/", ORIGIN);

    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) {
      if (!value) continue;
      if (["host", "connection", "content-length"].includes(key.toLowerCase())) continue;
      headers.set(key, Array.isArray(value) ? value.join(", ") : value);
    }

    const method = req.method || "GET";
    const body =
      method === "GET" || method === "HEAD"
        ? undefined
        : await new Promise((resolve, reject) => {
            const chunks = [];
            req.on("data", chunk => chunks.push(chunk));
            req.on("end", () => resolve(Buffer.concat(chunks)));
            req.on("error", reject);
          });

    const upstream = await fetch(target, {
      method,
      headers,
      body,
      redirect: "manual"
    });

    const responseHeaders = {};
    upstream.headers.forEach((value, key) => {
      if (!["content-encoding", "content-length", "transfer-encoding"].includes(key.toLowerCase())) {
        responseHeaders[key] = value;
      }
    });

    res.writeHead(upstream.status, responseHeaders);

    if (method === "HEAD") {
      res.end();
      return;
    }

    res.end(Buffer.from(await upstream.arrayBuffer()));
  } catch (error) {
    console.error(error);
    res.writeHead(502, { "content-type": "text/plain; charset=utf-8" });
    res.end("Origin proxy error");
  }
});

server.listen(Number(process.env.PORT || 10000), "0.0.0.0", () => {
  console.log("AmirMotefaker origin proxy ready");
});
