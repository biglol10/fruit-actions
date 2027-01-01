// 과일 가게. 만들어 둔 화면(dist)을 8080번에서 보여 줘요
import { readdir, readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { hostname } from "node:os";
import { extname } from "node:path";

const type = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css" };
const files = new Map();
for (const name of await readdir("dist", { recursive: true })) {
  if (extname(name)) files.set(`/${name}`, await readFile(`dist/${name}`));
}
const notice = process.env.NOTICE;                    // 오늘의 알림
if (!notice) {
  console.error("NOTICE 환경 변수가 없어요. 문을 못 열어요");
  process.exit(1);
}
const me = `과일 가게 ${process.env.VERSION ?? "연습"} · ${hostname().split(".")[0]} · ${notice}\n`;

const server = createServer((req, res) => {
  const path = req.url === "/" ? "/index.html" : req.url.split("?")[0];
  res.setHeader("Content-Type", type[extname(path)] ?? "text/plain; charset=utf-8");
  if (path === "/health") return res.end("ok\n");     // 로드 밸런서가 물어보는 곳
  if (path === "/version") return res.end(me);        // 지금 나가 있는 버전
  if (files.has(path)) return res.end(files.get(path));
  res.statusCode = 404;
  res.end("없는 주소예요\n");
});
server.keepAliveTimeout = 65000;                      // 로드 밸런서(60초)보다 늦게 끊어요
process.on("SIGTERM", () => server.close(() => process.exit(0)));
server.listen(8080, () => console.log(`${process.env.VERSION} 문을 열었어요`));
