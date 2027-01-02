"""Jana app/index.html (satu fail, boleh guna tanpa internet) daripada data.json."""
import base64, json, pathlib
import bina as b
D = pathlib.Path(__file__).parent
fon = "".join(f'@font-face{{font-family:{f};font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode((D/"fon"/n).read_bytes()).decode()})}}' for f, w, n in
  [("B",600,"baloo-2-latin-600-normal.woff2"),("B",800,"baloo-2-latin-800-normal.woff2"),("N",600,"nunito-latin-600-normal.woff2"),("N",800,"nunito-latin-800-normal.woff2"),("AQ",400,"amiri-quran-arabic-400-normal.woff2")])
import re
lk = (D/"app/lukisan.json").read_text()  # dijana oleh doodle.js
lk = re.sub(r' data-[igk]=\\"r?\\"', "", lk); LK = json.loads(lk); G = LK.pop("G")
data = json.loads((D/"data.json").read_text())
for w, n in zip(data["minggu"], (7,7,7,9)): assert len(w["kod"]) == n
assert all(len(data[k]) == 30 for k in ("hari", "hafal", "kuiz", "kisah", "kata", "aktiviti", "jurnal"))
j = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
t = (D/"app/templat.html").read_text()
for k, v in (("/*ZON*/", (D/"app/zon.js").read_text()+(D/"app/aksi.js").read_text()), ("/*KAMPUNG*/", (D/"app/kampung.js").read_text()), ("/*BABAK*/", "const LUKIS="+j(LK)+";\n"+(D/"app/babak.js").read_text()), ("/*LAGU*/", (D/"app/lagu.js").read_text()), ("/*FON*/", fon), ("/*DATA*/null", j(data)), ("/*GAMBAR*/null", j(G))): assert t.count(k) == 1; t = t.replace(k, v)
(D/"app/index.html").write_text(t); print("app", len(t)//1024, "KB")
