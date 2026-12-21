// Sort TSV rows by column two, numeric-aware (digit runs by value).
let data = "";
process.stdin.on("data", (chunk) => { data += chunk; });
process.stdin.on("end", () => {
  const trailing = data.endsWith("\n");
  const rows = (trailing ? data.slice(0, -1) : data).split("\n")
    .filter((row) => row.length > 0 || data.length > 0);
  const key = (row) => (row.replace(/\r$/, "").split("\t")[1] ?? "")
    .replace(/\d+/g, (run) => {
      const bare = run.replace(/^0+/, "");
      return "\u0001" + String(bare.length).padStart(6, "0") + bare + "\u0001";
    });
  const sorted = rows
    .map((row) => [key(row), row])
    .sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
    .map((pair) => pair[1]);
  if (sorted.length > 0) {
    process.stdout.write(sorted.join("\n") + (trailing ? "\n" : ""));
  }
});
