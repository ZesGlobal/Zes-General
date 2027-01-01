"""Jana app/index.html (satu fail, boleh guna tanpa internet) daripada data.json."""
import base64, json, pathlib
import bina as b
D = pathlib.Path(__file__).parent
fon = "".join(f'@font-face{{font-family:{f};font-weight:{w};src:url(data:font/woff2;base64,{base64.b64encode((D/"fon"/n).read_bytes()).decode()})}}' for f, w, n in
  [("B",600,"baloo-2-latin-600-normal.woff2"),("B",800,"baloo-2-latin-800-normal.woff2"),("N",600,"nunito-latin-600-normal.woff2"),("N",800,"nunito-latin-800-normal.woff2"),("AQ",400,"amiri-quran-arabic-400-normal.woff2")])
hero = f'''<svg class="gbr" viewBox="0 0 360 150" aria-hidden="true"><circle cx="318" cy="34" r="24" fill="{b.KUNING}"/><circle cx="308" cy="28" r="22" fill="#232a6b"/>{"".join(f'<circle cx="{x}" cy="{y}" r="1.6" fill="#fff3c4"/>' for x,y in [(20,30),(70,12),(120,38),(170,14),(222,30),(262,10),(346,80),(30,70)])}
<path d="M0 104Q90 74 180 100T360 92V150H0Z" fill="#39408f"/>{b.masjid(232,42,.62)}{b.rumah(4,66,.62,"#e9a24a")}<path d="M0 128Q120 108 360 126V150H0Z" fill="#2f7d5b"/>{b.peti(128,70,.72)}{b.watak("adam",66,56,.82,True)}{b.watak("sofea",206,56,.82,True)}{b.oyen(292,92,.6)}</svg>'''
G = dict(adam=b.watak("adam",teruja=True), sofea=b.watak("sofea",teruja=True), oyen=b.oyen(), peti=b.peti(), petiBuka=b.peti(buka=True), masjid=b.masjid(0,0,1), hero=hero, ikon=b.IK)
data = json.loads((D/"data.json").read_text())
for w, n in zip(data["minggu"], (7,7,7,9)): assert len(w["kod"]) == n
assert all(len(data[k]) == 30 for k in ("hari", "hafal", "kuiz"))
j = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
t = (D/"app/templat.html").read_text()
for k, v in (("/*FON*/", fon), ("/*DATA*/null", j(data)), ("/*GAMBAR*/null", j(G))): assert t.count(k) == 1; t = t.replace(k, v)
(D/"app/index.html").write_text(t); print("app", len(t)//1024, "KB")
