"""JSON catalog is canonical. Regenerate file://-compatible JS bundle."""
from pathlib import Path
import json
root=Path(__file__).parent
c=json.loads((root/"cameras.json").read_text())
r=json.loads((root/"recipes.json").read_text())
payload={"schema_version":1,"cameras":c["cameras"],"color_profiles":r["color_profiles"],"recipes":r["recipes"]}
(root/"catalog.js").write_text("/* Generated from cameras.json + recipes.json by data/sync_catalog.py. */\n(function(g){const d="+json.dumps(payload,ensure_ascii=False,separators=(",",":"))+";if(typeof module!=='undefined'&&module.exports)module.exports=d;else g.ToneCatalog=d;})(typeof window!=='undefined'?window:globalThis);\n",encoding="utf8")
