const base = "http://localhost:3000";
const results = [];

async function check(name, fn) {
  try {
    const msg = await fn();
    results.push(`PASS ${name}${msg ? ` — ${msg}` : ""}`);
  } catch (err) {
    results.push(`FAIL ${name} — ${err.message}`);
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

async function get(path) {
  const res = await fetch(base + path, { redirect: "manual" });
  const text = await res.text();
  return { res, text };
}

async function main() {
  await check("GET / returns 200", async () => {
    const { res, text } = await get("/");
    assert(res.status === 200, `status ${res.status}`);
    const ids = ["about", "skills", "work", "coding", "experience", "achievements", "contact", "top"];
    const missing = ids.filter((id) => !text.includes(`id="${id}"`));
    assert(missing.length === 0, `missing ids: ${missing.join(", ")}`);
    return `${ids.length} section ids present`;
  });

  await check("hero micro-line + name present", async () => {
    const { text } = await get("/");
    assert(text.includes("Geetika Mehta"), "name missing");
    assert(text.includes("genai-engineer"), "prompt line missing");
    assert(text.includes("400+"), "400+ stat missing");
    assert(text.includes("Claude Certified Developer"), "certification missing");
    assert(text.includes("InfoVision"), "experience missing");
    return "verified facts rendered";
  });

  await check("no fabricated Interview-prep live link", async () => {
    const { text } = await get("/");
    assert(!text.includes("interview-prep2.vercel.app"), "dead demo link found");
    return "dead demo not linked";
  });

  await check("GET /llms.txt returns 200 text/plain", async () => {
    const res = await fetch(base + "/llms.txt");
    const text = await res.text();
    assert(res.status === 200, `status ${res.status}`);
    const ct = res.headers.get("content-type") || "";
    assert(ct.includes("text/plain"), `content-type ${ct}`);
    assert(text.includes("# Geetika Mehta"), "title missing");
    assert(text.includes("AI-prompt-optimizer"), "project missing");
    assert(text.includes("400+"), "coding stat missing");
    assert(text.includes("Claude Certified Developer"), "cert missing");
    assert(text.includes("Chitkara University"), "education missing");
    return `${text.length} bytes`;
  });

  for (const path of ["/sitemap.xml", "/robots.txt", "/opengraph-image"]) {
    await check(`GET ${path} returns 200`, async () => {
      const res = await fetch(base + path);
      assert(res.status === 200, `status ${res.status}`);
      return res.headers.get("content-type") || "";
    });
  }

  for (const img of [
    "/images/avatar.webp",
    "/images/ai-prompt-optimizer-1.webp",
    "/images/ai-prompt-optimizer-2.webp",
    "/images/interview-prep-1.webp",
    "/images/interview-prep-2.webp",
    "/images/interview-prep-3.webp",
  ]) {
    await check(`image ${img}`, async () => {
      const res = await fetch(base + img);
      assert(res.status === 200, `status ${res.status}`);
      return "200";
    });
  }

  const externals = [
    "https://github.com/geetikamehta06/AI-prompt-optimizer",
    "https://github.com/geetikamehta06/Interview-prep2",
    "https://github.com/geetikamehta06/Diabetic-Analysis",
    "https://github.com/geetikamehta06",
    "https://www.linkedin.com/in/geetika-mehta06/",
  ];
  for (const url of externals) {
    await check(`HEAD ${url}`, async () => {
      const res = await fetch(url, { method: "HEAD", redirect: "follow" });
      // LinkedIn rejects automated HEAD/GET with 405/999 (bot protection)
      const linkedinOk =
        url.includes("linkedin.com") && [403, 405, 999].includes(res.status);
      assert(res.status < 400 || linkedinOk, `status ${res.status}`);
      return String(res.status);
    });
  }

  console.log(results.join("\n"));
  const failed = results.filter((r) => r.startsWith("FAIL"));
  console.log(`\n${results.length - failed.length}/${results.length} passed`);
  process.exit(failed.length ? 1 : 0);
}

main();
