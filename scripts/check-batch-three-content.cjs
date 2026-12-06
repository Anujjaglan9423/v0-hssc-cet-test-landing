const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { existsSync } = require("node:fs");
const { setTimeout: delay } = require("node:timers/promises");
const { routes } = require("../docs/seo/batch-03-page-manifest.json");
const { batchThreeStudy } = require("../lib/batch-three-study.ts");
const questions = require("../lib/data/uttarakhand-current-affairs-2026.json");

const origin = "http://127.0.0.1:43818";
const htmlText = (value) => value.replace(/[&<>"']/g, (char) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#x27;",
})[char]);
const keyFor = (route) => route.split("/").at(-1);

async function check() {
  const keys = routes.map(({ route }) => keyFor(route));
  assert.equal(new Set(keys).size, 25, "Batch 3 route count");
  assert.deepEqual(Object.keys(batchThreeStudy).sort(), [...keys].sort());
  assert.equal(new Set(questions.map((question) => question.id)).size, 300);
  assert.equal(questions.filter((question) => question.reference).length, 6);
  for (const question of questions) {
    assert.equal(question.options.length, 4, `Options for question ${question.id}`);
    assert(question.options[question.answerIndex], `Answer for question ${question.id}`);
    assert([question.question, question.explanation, ...question.options].every((pair) => pair.hi.trim() && pair.en.trim()));
  }

  const server = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "start", "-H", "127.0.0.1", "-p", "43818"], { stdio: "inherit" });
  try {
    let ready = false;
    for (let attempt = 0; attempt < 60; attempt++) {
      if (server.exitCode !== null) throw Error("Next.js server exited");
      const response = await fetch(origin + "/robots.txt").catch(() => null);
      if (response?.ok) {
        ready = true;
        break;
      }
      await delay(300);
    }
    assert(ready, "Next.js production server ready");

    const titles = new Set();
    const descriptions = new Set();
    const routeHtml = new Map();
    const get = async (route) => {
      if (!routeHtml.has(route)) {
        const response = await fetch(origin + route, { redirect: "error", signal: AbortSignal.timeout(20000) });
        assert.equal(response.status, 200, route);
        routeHtml.set(route, await response.text());
      }
      return routeHtml.get(route);
    };

    for (const { route, url, pageSource, metadataSource } of routes) {
      assert(existsSync(pageSource) && existsSync(metadataSource), route);
      const key = keyFor(route);
      const data = batchThreeStudy[key];
      const html = await get(route);
      const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
      const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
      assert.equal(title, htmlText(`${data.title} | CET TEST`), route);
      assert.equal(description, htmlText(data.description), route);
      assert.equal((html.match(/<h1[ >]/g) || []).length, 1, route);
      assert(html.includes(`rel="canonical" href="${url}"`), route);
      assert(html.includes(`id="study-notes-${key}"`), route);
      for (const text of [...data.heading, ...data.overview, ...data.studyHeading, ...data.studyNote]) {
        assert(html.includes(htmlText(text)), `Missing rendered study text on ${route}: ${text}`);
      }
      assert(html.includes(`href="${htmlText(data.related.href)}"`), route);
      const [destination, fragment] = data.related.href.split("#");
      const linked = await get(destination || route);
      if (fragment) assert(linked.includes(`id="${fragment}"`), data.related.href);
      if (data.source) assert(html.includes(`href="${htmlText(data.source.href)}"`), route);

      const chapterItems = questions.filter((question) => question.section === key);
      for (const question of chapterItems) {
        assert(html.includes(`id="question-${question.id}"`), route);
        if (question.reference) assert(html.includes(`href="${htmlText(question.reference)}"`), route);
      }
      titles.add(title);
      descriptions.add(description);
    }
    assert.equal(titles.size, 25);
    assert.equal(descriptions.size, 25);

    const capf = await get("/current-affairs/by-topic/capf-act-2026");
    assert(capf.includes("Act No. 9 of 2026") && capf.includes("8 October 2026"));
    const bill = await get("/current-affairs/by-topic/constitution-131st-amendment");
    assert(bill.includes("ceiling from 550 to 850"));
    const welfare = await get("/haryana-gk/welfare-schemes");
    assert(welfare.includes("₹3,200") && welfare.includes("1 नवंबर 2025"));
    const awards = await get("/current-affairs/by-topic/awards-honours-2026");
    assert(awards.includes("Selected award winners") && awards.includes("Anant Nag"));
    console.log("Batch 3 Phase 2 SSR passed for 25 routes, context links and 300 question anchors");
  } finally {
    server.kill();
  }
}

check().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
