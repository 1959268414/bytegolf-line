import { readFileSync, writeFileSync, readdirSync } from "node:fs";
const [f] = readdirSync("/input");
const L = readFileSync(`/input/${f}`, "utf8").split("\n");
L.pop();
const out = L.map((line) => {
    const chars = [...line];
    for (let i = 1; i < chars.length; i += 2) [chars[i - 1], chars[i]] = [chars[i], chars[i - 1]];
    return chars.join("");
});
writeFileSync(`/output/${f.replace(/\.in$/, ".out")}`, out.join("\n") + "\n");
