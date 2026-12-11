# Genera contenuti/ada.js dai copioni di Ada (testo letto = trascrizione mostrata nella pagina)
import re, json, sys, pathlib
cop = pathlib.Path(sys.argv[1]); out = pathlib.Path(sys.argv[2])
meta = {
 "ada-00-presentazione": ("Ada si presenta", "Chi sono e come visitare la mostra", "0"),
 "ada-01-dal-1943-al-1946": ("Dal 1943 al 1946", "Come si arriva all'Assemblea Costituente", "1"),
 "ada-02-il-voto": ("Il voto alle donne", "Un lungo cammino, dall'Unità al 2 giugno 1946", "2"),
 "ada-03-delli-castelli": ("Filomena Delli Castelli", "Città Sant'Angelo 1916 – Pescara 2010 · pannello 7", "3"),
 "ada-04-federici": ("Maria Federici", "L'Aquila 1899 – Roma 1984 · pannello 9", "3"),
 "ada-06-iotti": ("Nilde Iotti", "Reggio Emilia 1920 – Roma 1999 · pannello 14", "3"),
 "ada-05-mattei": ("Teresa Mattei", "Genova 1921 – Usigliano 2013 · pannello 16", "3"),
 "ada-07-merlin": ("Lina Merlin", "Pozzonovo 1887 – Padova 1979 · pannello 17", "3"),
 "ada-08-penna": ("Ottavia Penna", "Caltagirone 1907 – 1986 · pannello 24", "3"),
 "ada-09-promesse-e-riserve": ("Promesse, riserve, conquiste", "Che cosa ha promesso la Costituzione alle donne, e quanto ci è voluto", "4"),
}
tracce = []
for stem, (titolo, sotto, gruppo) in meta.items():
    righe = (cop / f"{stem}.txt").read_text(encoding="utf-8").splitlines()
    par = []
    for r in righe:
        r = r.strip()
        if not r or r.startswith("#") or r.startswith("@"): continue
        r = re.sub(r"^Ah?da:\s*", "", r).replace("Ahda", "Ada")
        par.append(r)
    tracce.append({"id": stem[:6], "file": f"audio/ada/{stem}.mp3", "titolo": titolo, "sotto": sotto, "gruppo": gruppo, "testo": par})
out.write_text("/* Generato da genera_ada_js.py a partire dai copioni di Ada: non modificare a mano. */\nwindow.ADA_TRACCE = " + json.dumps(tracce, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
print(len(tracce), "tracce")
