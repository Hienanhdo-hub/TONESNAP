import json
from pathlib import Path
root=Path(__file__).parent
def string():return {"type":"string"}
def number(a,b):return {"type":"number","minimum":a,"maximum":b}
def arr(items,**kw):return {"type":"array","items":items,**kw}
def obj(props,required=None,extra=False):
    return {"type":"object","properties":props,"required":list(props) if required is None else required,"additionalProperties":extra}
def enum(*v):return {"enum":list(v)}
def dump(name,s):
    (root/(name+".schema.json")).write_text(json.dumps({"$schema":"https://json-schema.org/draft/2020-12/schema",**s},indent=2)+"\n")
profiles=enum("warm-film","moody","airy","classic","vivid","mono","sunset","flash-retro","peach-skin","forest-matte")
ratio=number(0,1)
analysis=obj({"schema_version":{"const":1},"method":enum("local-pixel-v1","vision-v1"),"sampled_pixels":{"type":"integer","minimum":1},"width":{"type":"integer","minimum":1},"height":{"type":"integer","minimum":1},**{k:ratio for k in ["mean","saturation","contrast","p10","p50","p90","shadows","highlights","neutral_fraction"]},"warmth":number(-1,1),"tint":number(-1,1),"white_balance_evidence":enum("low-saturation-pixels","palette-only"),"palette":arr(obj({"hex":{"type":"string","pattern":"^#[0-9a-fA-F]{6}$"},"share":ratio,"name":{"type":"string","maxLength":60}}),minItems=1,maxItems=5),"histogram":arr(ratio,minItems=32,maxItems=32),"profile_id":profiles})
dump("analysis",analysis)
dump("recipe",obj({"schema_version":{"const":1},"recipe_id":string(),"camera_id":string(),"profile_id":profiles,"method":enum("bounded-heuristic-v1","curated-preset-v1"),"lens":{"type":["string","null"]},"settings":{"type":"object","additionalProperties":{"type":["string","number"]}},"notes":arr(string()),"confidence_label":string(),"sources":arr({"type":"string","format":"uri"})}))
entry=obj({"id":string(),"name":{"type":"string","maxLength":140},"created_at":{"type":"string","format":"date-time"},"analysis":{"$ref":"analysis.schema.json"},"thumbnail":{"type":["string","null"],"maxLength":150000},"camera_id":string(),"owner":{"type":"boolean"},"lens":string(),"body":enum("all","mirrorless","compact"),"profile":string()})
dump("anonymous_sessions",obj({"schema_version":{"const":1},"camera_id":string(),"owner":{"type":"boolean"},"lens":string(),"body":enum("all","mirrorless","compact"),"profile":string(),"storeThumb":{"type":"boolean"},"active_id":{"type":["string","null"]},"history":arr(entry,maxItems=12)}))
setting={"oneOf":[obj({"label":string(),"type":{"const":"number"},"min":{"type":"number"},"max":{"type":"number"},"step":{"type":"number","exclusiveMinimum":0}},extra=True),obj({"label":string(),"type":{"const":"enum"},"values":arr({"type":["number","string"]})},extra=True)]}
dump("cameras",obj({"schema_version":{"const":1},"cameras":arr(obj({"id":string(),"brand":string(),"model":string(),"aliases":arr(string()),"type":enum("mirrorless","compact"),"sensor":string(),"processor":string(),"mount":string(),"color_system":enum("film_simulation","creative_style","creative_look","picture_style","picture_control"),"settings":{"type":"object","additionalProperties":setting},"lens_options":arr(string()),"features":arr(string()),"sources":arr({"type":"string","format":"uri"})},extra=True))}))
profile=obj({"id":profiles,"name":string(),"tags":arr(string()),"summary":string(),"target":obj({"warmth":number(-1,1),"saturation":ratio,"contrast":ratio,"brightness":ratio}),"palette":arr({"type":"string","pattern":"^#[0-9A-Fa-f]{6}$"},minItems=5,maxItems=5),"category":string(),"shooting_tip":string(),"auto_detect":{"type":"boolean"},"example_status":{"const":"illustration"}})
seed=obj({"id":string(),"camera_id":string(),"profile_id":profiles,"tags":arr(string()),"settings":{"type":"object","additionalProperties":{"type":["number","string"]}},"origin":string(),"version":{"type":"integer"}})
dump("recipes",obj({"schema_version":{"const":1},"color_profiles":arr(profile),"recipes":arr(seed)}))
