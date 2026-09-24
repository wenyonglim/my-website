import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(new URL(path, "http://localhost"), {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the homepage and collection navigation", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /Thoughts, occasionally\./);
  assert.match(html, /href="\/mental-models"/);
  assert.match(html, /id="notes"/);
  assert.match(html, /id="cv"/);
});

test("server-renders the mental models collection with page-specific metadata", async () => {
  const response = await render("/mental-models");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>Mental models — Wen-Yong Lim<\/title>/);
  assert.match(html, /<h1[^>]*>Mental models\.<\/h1>/);
  assert.match(html, /Room for a new perspective\./);
  assert.match(html, /aria-current="page"/);
  assert.match(html, /href="\/"/);
  assert.doesNotMatch(html, /Your site is taking shape/);
});
