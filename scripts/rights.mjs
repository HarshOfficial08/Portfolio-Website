import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const font = "@fontsource-variable/manrope";
const fontPath = `node_modules/${font}/files/manrope-latin-wght-normal.woff2`;
const read = (path) => readFileSync(path, "utf8");
const digest = (path) =>
  createHash("sha256").update(readFileSync(path)).digest("hex");
const { packages } = JSON.parse(read("package-lock.json"));
const dependencies = Object.entries(packages)
  .filter(([path]) => path)
  .map(([path, p]) => {
    assert(p.license && p.integrity, `Missing package metadata for ${path}`);
    return [path.slice(13), p.version, p.license].join(" ");
  })
  .sort();
const resume = "Harsh_Kewalramani.pdf";
const inventory = {
  resume: digest(`public/${resume}`),
  dependencies,
  manrope: digest(fontPath),
  images: Object.fromEntries(
    ["icon.svg", "social.png"].map((name) => [name, digest(`public/${name}`)]),
  ),
  assets: readdirSync("public", { recursive: true, withFileTypes: true })
    .filter(
      (file) =>
        file.isFile() &&
        !(file.parentPath === "public" && file.name === "notices.txt"),
    )
    .map((file) => `${file.parentPath}/${file.name}`)
    .sort(),
};
const record = "scripts/reviewed.json";
if (process.argv.includes("--record-review")) {
  writeFileSync(record, `${JSON.stringify(inventory, null, 2)}\n`);
} else {
  assert.deepEqual(
    inventory,
    JSON.parse(read(record)),
    "Review package or font changes before updating scripts/reviewed.json",
  );
}

if (process.argv.includes("--export")) {
  const files = readdirSync("out", { recursive: true, withFileTypes: true });
  let fonts = 0;
  assert.equal(
    digest(`out/${resume}`),
    inventory.resume,
    "Unexpected Resume PDF",
  );
  for (const file of files) {
    const path = `${file.parentPath}/${file.name}`;
    if (path === `out/${resume}` && file.isFile()) continue;
    assert(
      !file.isSymbolicLink() &&
        !/HSK_Codex|HSK_HANDOFF|Harsh_Kewalramani|\.tools/i.test(path),
      path,
    );
    if (!file.isFile()) continue;
    // License notices contain upstream authors' contact details.
    if (path === "out/notices.txt") {
      assert.equal(digest(path), digest("public/notices.txt"));
      continue;
    }
    const image = inventory.images[path.slice("out/".length)];
    if (image) {
      assert.equal(digest(path), image, `Unreviewed image ${path}`);
      continue;
    }
    if (path.endsWith(".woff2")) {
      assert.equal(digest(path), inventory.manrope, `Unreviewed font ${path}`);
      fonts++;
    } else {
      assert(
        /\.(html|js|css|txt|json|rsc|map)$/i.test(path),
        `Review new static asset ${path}`,
      );
      assert(
        !/HSK_Codex|HSK_HANDOFF|Harsh_Kewalramani\.(pdf|tex)|@gmail\.com|tel:\+91/i.test(
          read(path).replaceAll(`/${resume}`, ""),
        ),
        path,
      );
    }
  }
  assert(
    fonts > 0 &&
      read("out/notices.txt").includes(
        read(`node_modules/${font}/LICENSE`).trim(),
      ),
  );
  console.log(
    "Export matches the reviewed font and file types. No private handoff markers found.",
  );
} else {
  const notices = new Map();
  function add(name, path) {
    const license = read(path).trim();
    assert(license.length > 0, path);
    if (!notices.has(license)) notices.set(license, []);
    notices.get(license).push(name);
  }
  for (const pkg of [
    font,
    "next",
    "react",
    "react-dom",
    "scheduler",
    "styled-jsx",
    "@swc/helpers",
  ]) {
    const dir = `node_modules/${pkg}`;
    const file = readdirSync(dir).find((f) => /^license(\.md)?$/i.test(f));
    assert(file, dir);
    add(`${pkg} ${packages[dir].version}`, `${dir}/${file}`);
  }
  // Include upstream compiled-package notices even when tree shaking removes a module.
  const compiled = "node_modules/next/dist/compiled";
  for (const f of readdirSync(compiled, {
    recursive: true,
    withFileTypes: true,
  })) {
    if (f.isFile() && /^(license|notice)(\.txt|\.md)?$/i.test(f.name)) {
      const path = `${f.parentPath}/${f.name}`;
      if (read(path).trim())
        add(f.parentPath.replace(compiled, "Next.js compiled"), path);
    }
  }
  const body = Array.from(
    notices,
    ([license, names]) => `${names.sort().join(", ")}\n\n${license}`,
  );
  writeFileSync(
    "public/notices.txt",
    "Third-party notices\nIncludes upstream framework notices for components that may be omitted from this build.\n\n" +
      body.join("\n\n--------------------\n\n") +
      "\n",
  );
}
