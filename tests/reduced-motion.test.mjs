import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import postcss from "postcss";
import tailwindcss from "tailwindcss";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const sources = await Promise.all([
  read("../src/components/shared/Modal.tsx"),
  read("../src/components/toast/TxToast.tsx"),
]);
const tokens = await read("../src/theme/tokens.css");

async function compile(source) {
  const result = await postcss([
    tailwindcss({
      content: [{ raw: source, extension: "tsx" }],
      corePlugins: { preflight: false },
      plugins: [],
    }),
  ]).process(`${tokens}\n@tailwind utilities;`, { from: undefined });
  return result.root;
}

function verify(root, expectedCount) {
  const animations = [];
  root.walkDecls("animation", (declaration) => animations.push(declaration));
  assert.equal(animations.length, expectedCount, "each component state must generate a usable animation");
  for (const declaration of animations) {
    const media = [];
    for (let parent = declaration.parent; parent; parent = parent.parent) {
      if (parent.type === "atrule" && parent.name === "media") media.push(parent.params);
    }
    assert.ok(media.some((condition) => /^\(prefers-reduced-motion:\s*no-preference\)$/.test(condition)),
      "every animation must require no reduced-motion preference");
    const name = declaration.value.split(/\s+/)[0];
    assert.match(name, /^sorokit-(enter|exit)$/);
    assert.match(declaration.value, /150ms/);
    const frames = [];
    root.walkAtRules("keyframes", (rule) => {
      if (rule.params === name) frames.push(rule);
    });
    assert.equal(frames.length, 1, `${name} must have shipped keyframes`);
    const opacity = {};
    frames[0].walkRules((rule) => {
      rule.walkDecls("opacity", (decl) => { opacity[rule.selector] = decl.value; });
    });
    assert.deepEqual(opacity, name === "sorokit-enter"
      ? { from: "0", to: "1" } : { from: "1", to: "0" });
  }
}

test("actual modal and toast classes generate motion-gated fades", async () => {
  verify(await compile(sources[0]), 1);
  verify(await compile(sources[1]), 2);
});

test("regression rejects unconditional animations", async () => {
  for (const [index, source] of sources.entries()) {
    const unconditional = source.replaceAll("motion-safe:", "");
    assert.notEqual(unconditional, source);
    const root = await compile(unconditional);
    assert.throws(() => verify(root, index === 0 ? 1 : 2), /every animation must require/);
  }
});
