"""Build the Bio × AI Ecosystem snapshot from Pacific Data's public dataset."""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import subprocess
import unicodedata
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "_build" / "sources" / "pacificdata-bioxai-2026-12-31.js"
OUT = ROOT / "ai-bio-atlas" / "ecosystem"
PEOPLE_EN = ROOT / "people" / "index.html"
CHECKED = "2026-12-31"
UPSTREAM = "https://pacificdata.ai/bioxai#map"

CLUSTERS = {
    "drug": {"en": "AI drug discovery", "zh": "AI 药物发现"},
    "prot": {"en": "Protein design", "zh": "蛋白质设计"},
    "lab": {"en": "Autonomous labs and CROs", "zh": "自主实验室与 CRO"},
    "cell": {"en": "Genomics and virtual cells", "zh": "基因组与虚拟细胞"},
    "health": {"en": "Healthcare AI", "zh": "医疗 AI"},
    "data": {"en": "Evals, RL environments and data", "zh": "评测、强化学习环境与数据"},
    "trials": {"en": "Clinical trials AI", "zh": "临床试验 AI"},
    "agent": {"en": "AI scientists", "zh": "AI 科学家"},
    "tool": {"en": "Software for scientists", "zh": "科研软件"},
    "open": {"en": "Frontier labs and nonprofits", "zh": "前沿实验室与非营利机构"},
    "comm": {"en": "Community and investors", "zh": "社区与投资人"},
    "neuro": {"en": "Neurotech", "zh": "神经技术"},
    "safe": {"en": "Biosecurity", "zh": "生物安全"},
}
REGIONS = {
    "US": {"en": "United States", "zh": "美国"},
    "Europe": {"en": "Europe", "zh": "欧洲"},
    "China": {"en": "China", "zh": "中国"},
    "India": {"en": "India", "zh": "印度"},
    "Other": {"en": "Other regions", "zh": "其他地区"},
}
LABS = {
    "wet": {"en": "Wet lab", "zh": "湿实验"},
    "comp": {"en": "Compute", "zh": "计算"},
    "both": {"en": "Wet lab and compute", "zh": "湿实验与计算"},
}
FOCUS_RULES = {
    "rna": re.compile(
        r"\b(?:rna|mrna|sirna|shrna|trna|rrna|lncrna|microrna|ribozyme|ribosom|"
        r"transcriptom|oligonucleotide|spliceosom|rna[- ]?seq)\b",
        re.I,
    ),
    "synbio": re.compile(
        r"synthetic biology|synbio|genetic circuit|genome engineering|"
        r"directed evolution|engineered cell|cell programming|metabolic engineering|"
        r"ginkgo|programmable dna|genetic engineering|designs? (?:new )?enzymes?|"
        r"enzyme design|engineers? microbes?|makes long dna|dna synthes|"
        r"genome written|industrial biotech|fermentation",
        re.I,
    ),
    "immuno": re.compile(
        r"\b(?:cancer|tumou?r|oncolog|immunotherap|immuno-?oncolog|car-?t|"
        r"checkpoint|neoantigen|antibody[- ]drug|adc)\b",
        re.I,
    ),
    "ai4bio": re.compile(
        r"\b(?:ai|a\.i\.|machine learning|deep learning|foundation model|"
        r"language model|neural|llm|alphafold|virtual cell)\b",
        re.I,
    ),
}


def digest(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def slugify(value: str) -> str:
    text = unicodedata.normalize("NFD", value).lower()
    text = "".join(ch for ch in text if unicodedata.category(ch) != "Mn")
    text = re.sub(r"[^a-z0-9]+", "-", text).strip("-")
    return text or "item"


def norm_name(value: str) -> str:
    text = unicodedata.normalize("NFD", value or "")
    text = "".join(ch for ch in text if unicodedata.category(ch) != "Mn")
    text = re.sub(r"\s*\([^)]*\)", "", text)
    return re.sub(r"[^a-z0-9]", "", text.lower())


def load_source() -> dict:
    script = r"""
const fs = require("fs");
const vm = require("vm");
const src = fs.readFileSync(process.argv[1], "utf8");
const sandbox = { module: { exports: {} }, console };
vm.createContext(sandbox);
vm.runInContext(src + "\nthis.__out={CO,TIES,SRC,VOICES,MEET,SHOWS,NEEDS,LAB,ACAD,CHECKED};", sandbox);
process.stdout.write(JSON.stringify(sandbox.__out));
"""
    raw = subprocess.check_output(["node", "-e", script, str(SOURCE)], text=True)
    return json.loads(raw)


def people_index() -> list[dict]:
    html = PEOPLE_EN.read_text(encoding="utf-8")
    rows = []
    for block in re.finditer(
        r'<details class="person"([^>]*)>([\s\S]*?)</details>', html
    ):
        attrs, body = block.group(1), block.group(2)
        pid = re.search(r'id="(p\d+)"', attrs)
        name = re.search(r'person-name-main">([^<]+)', body)
        if not pid or not name:
            continue
        handles = {
            h.lower()
            for h in re.findall(r"https://x\.com/([A-Za-z0-9_]+)", body, flags=re.I)
        }
        rows.append({"id": pid.group(1), "name": name.group(1), "handles": handles})
    count = re.search(r'id="people-count"[^>]*>(\d+) people<', html)
    assert count and rows and len(rows) == int(count.group(1)), "Check the People total"
    ids = {row["id"] for row in rows}
    assert len(ids) == len(rows), "Duplicate People identifiers"
    zh = (ROOT / "zh" / "people" / "index.html").read_text(encoding="utf-8")
    assert ids == set(re.findall(r'<details class="person"[^>]*id="(p\d+)"', zh)), "People pages differ"
    return rows


def match_site_person(name: str, handles: set[str], catalog: list[dict]) -> dict | None:
    keys = {norm_name(name)}
    handle_keys = {h.lower() for h in handles if h}
    for row in catalog:
        if keys & {norm_name(row["name"])} or handle_keys & row["handles"]:
            return {"id": row["id"], "name": row["name"]}
    return None


def focus_tags(*parts: str) -> list[str]:
    text = " ".join(p for p in parts if p)
    tags = [key for key, pattern in FOCUS_RULES.items() if pattern.search(text)]
    return tags


def website_url(value: str | None) -> str | None:
    if not value:
        return None
    value = value.strip()
    if value.startswith("http://") or value.startswith("https://"):
        return value
    return "https://" + value.lstrip("/")


def x_url(handle: str | None) -> str | None:
    if not handle:
        return None
    return "https://x.com/" + handle.lstrip("@")


def meet_url(value: str | None) -> str | None:
    if not value:
        return None
    if value.startswith("http"):
        return value
    if value.startswith("search?"):
        return "https://x.com/" + value
    return "https://x.com/" + value.lstrip("/")


def unique_slug(base: str, used: set[str]) -> str:
    slug = slugify(base)
    candidate = slug
    n = 2
    while candidate in used:
        candidate = f"{slug}-{n}"
        n += 1
    used.add(candidate)
    return candidate


def build() -> dict:
    src = load_source()
    catalog = people_index()
    lab_of = {}
    for kind, names in src["LAB"].items():
        for name in names:
            lab_of[name] = kind

    org_slugs: set[str] = set()
    orgs = []
    org_by_name = {}
    for row in src["CO"]:
        slug = unique_slug(row["n"], org_slugs)
        people = []
        for person in row.get("p") or []:
            name, role = person[0], person[1] if len(person) > 1 else ""
            handle = person[2] if len(person) > 2 else None
            linkedin = person[3] if len(person) > 3 else None
            people.append(
                {
                    "name": name,
                    "role": role or "",
                    "x": handle or None,
                    "linkedin": linkedin or None,
                }
            )
        source = row.get("s") or [None, None]
        org = {
            "id": slug,
            "name": row["n"],
            "cluster": row["c"],
            "region": row.get("r") or "",
            "hq": row.get("h") or "",
            "x": row.get("x") or None,
            "website": website_url(row.get("w")),
            "summary": row.get("d") or "",
            "funding": row.get("f") or "",
            "amount": row.get("amt"),
            "investors": row.get("inv") or [],
            "people": people,
            "sourceLabel": source[0] if source else None,
            "sourceUrl": source[1] if source and len(source) > 1 else None,
            "lab": lab_of.get(row["n"]),
        }
        org["focus"] = focus_tags(
            org["name"], org["summary"], org["funding"], " ".join(org["investors"])
        )
        if org["cluster"] in {"drug", "prot", "cell", "agent", "data", "tool", "lab", "trials", "open"}:
            if "ai4bio" not in org["focus"]:
                org["focus"].append("ai4bio")
        orgs.append(org)
        org_by_name[org["name"]] = org

    people = []
    people_by_key: dict[str, dict] = {}
    person_slugs: set[str] = set()

    def person_key(name: str, handle: str | None) -> str:
        return (handle or "").lower() or ("name:" + norm_name(name))

    def get_person(name: str, handle: str | None) -> dict:
        key = person_key(name, handle)
        if handle:
            alt = "name:" + norm_name(name)
            if key not in people_by_key and alt in people_by_key:
                person = people_by_key.pop(alt)
                people_by_key[key] = person
                person["x"] = handle
                return person
        if key not in people_by_key and not handle:
            for existing in people_by_key.values():
                if norm_name(existing["name"]) == norm_name(name):
                    return existing
        if key not in people_by_key:
            person = {
                "id": unique_slug(name, person_slugs),
                "name": name,
                "x": handle or None,
                "linkedin": None,
                "orgs": [],
                "roles": {},
                "cluster": "",
                "why": "",
                "place": "",
                "group": "",
                "meet": None,
                "sitePerson": None,
            }
            people_by_key[key] = person
            people.append(person)
        person = people_by_key[key]
        if handle and not person.get("x"):
            person["x"] = handle
        return person

    for org in orgs:
        for member in org["people"]:
            person = get_person(member["name"], member["x"])
            if org["id"] not in person["orgs"]:
                person["orgs"].append(org["id"])
            if member["role"]:
                person["roles"][org["id"]] = member["role"]
            if member["linkedin"] and not person["linkedin"]:
                person["linkedin"] = member["linkedin"]
            if not person["cluster"]:
                person["cluster"] = org["cluster"]

    for name, handle, why, cluster, org_name, *rest in src["VOICES"]:
        role = rest[0] if rest else ""
        person = get_person(name, handle)
        person["why"] = why or person["why"]
        person["cluster"] = cluster or person["cluster"]
        if org_name and org_name in org_by_name:
            oid = org_by_name[org_name]["id"]
            if oid not in person["orgs"]:
                person["orgs"].append(oid)
            if role:
                person["roles"][oid] = role

    for name, handle, why, cluster, org_name, role, post in src["MEET"]:
        person = get_person(name, handle)
        person["why"] = person["why"] or why
        person["cluster"] = person["cluster"] or cluster
        person["meet"] = meet_url(post)
        if org_name and org_name in org_by_name:
            oid = org_by_name[org_name]["id"]
            if oid not in person["orgs"]:
                person["orgs"].append(oid)
            if role:
                person["roles"][oid] = role

    for group, rows in src["ACAD"].items():
        for row in rows:
            handle, place = row[0], row[1]
            if len(row) == 2:
                person = next(
                    (p for p in people if (p.get("x") or "").lower() == handle.lower()),
                    None,
                )
                if person:
                    person["place"] = person["place"] or place
                    person["group"] = person["group"] or group
                continue
            name, why, cluster = row[2], row[3] if len(row) > 3 else "", row[4] if len(row) > 4 else ""
            person = get_person(name, handle)
            person["place"] = place
            person["group"] = group
            person["why"] = person["why"] or why
            person["cluster"] = person["cluster"] or cluster

    org_lookup = {org["id"]: org for org in orgs}
    for person in people:
        handles = {person["x"]} if person.get("x") else set()
        person["sitePerson"] = match_site_person(person["name"], handles, catalog)
        org_text = " ".join(org_lookup[oid]["summary"] for oid in person["orgs"] if oid in org_lookup)
        person["focus"] = focus_tags(person["name"], person["why"], person["place"], org_text)
        if person["cluster"] in {"drug", "prot", "cell", "agent", "data", "tool", "lab", "trials", "open"}:
            if "ai4bio" not in person["focus"]:
                person["focus"].append("ai4bio")

    ties = []
    for left, right, why in src["TIES"]:
        ties.append(
            {
                "from": org_by_name[left]["id"],
                "to": org_by_name[right]["id"],
                "fromName": left,
                "toName": right,
                "why": why,
            }
        )

    shows = [{"name": n, "summary": s, "url": u} for n, s, u in src["SHOWS"]]
    sources = [{"id": key, "label": label, "url": url} for key, (label, url) in src["SRC"].items()]
    needs = [
        {"group": group, "need": need, "orgs": [org_by_name[n]["id"] for n in names]}
        for group, need, names in src["NEEDS"]
    ]

    overlaps = [
        {
            "personId": p["id"],
            "name": p["name"],
            "sitePersonId": p["sitePerson"]["id"],
            "siteName": p["sitePerson"]["name"],
        }
        for p in people
        if p["sitePerson"]
    ]

    data = {
        "attribution": {
            "name": "Pacific Data",
            "url": UPSTREAM,
            "site": "https://pacificdata.ai",
            "checked": CHECKED,
            "checkedLabel": src["CHECKED"],
            "note": "Organisation, people, tie, meeting and reading records come from Pacific Data's public Bio x AI map. This site republishes a searchable snapshot and is not the original map.",
        },
        "checked": CHECKED,
        "clusters": CLUSTERS,
        "regions": REGIONS,
        "labs": LABS,
        "organisations": orgs,
        "people": people,
        "ties": ties,
        "shows": shows,
        "sources": sources,
        "needs": needs,
        "counts": {
            "organisations": len(orgs),
            "people": len(people),
            "voices": len(src["VOICES"]),
            "meetings": len(src["MEET"]),
            "ties": len(ties),
            "shows": len(shows),
            "sources": len(sources),
            "clusters": len(CLUSTERS),
            "sitePeople": len(overlaps),
        },
        "overlaps": overlaps,
        "clusterCounts": dict(Counter(o["cluster"] for o in orgs)),
        "focusCounts": {
            key: sum(1 for o in orgs if key in o["focus"]) for key in FOCUS_RULES
        },
    }
    assert data["counts"]["organisations"] == 564
    assert data["counts"]["voices"] == 126
    assert data["counts"]["meetings"] == 41
    assert data["counts"]["ties"] == 25
    assert data["counts"]["shows"] == 9
    assert data["counts"]["sources"] == 35
    assert set(data["clusterCounts"]) == set(CLUSTERS)
    return data


def write_data(data: dict) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / "data.json"
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(
        f"Ecosystem  {data['counts']['organisations']} organisations / "
        f"{data['counts']['people']} people / {data['counts']['sitePeople']} linked to People"
    )


def refresh_assets() -> None:
    pattern = re.compile(r'((?:href|src|data-data)=")([^"]*(?:style\.css|app\.js|data\.json))(?:\?v=[^"]+)?(")')
    files = {
        "style.css": OUT / "style.css",
        "app.js": OUT / "app.js",
        "data.json": OUT / "data.json",
    }
    pages = [OUT / "index.html", ROOT / "zh" / "ai-bio-atlas" / "ecosystem" / "index.html"]
    for html in pages:
        original = html.read_text(encoding="utf-8")

        def repl(match: re.Match[str]) -> str:
            name = Path(match.group(2)).name
            return match.group(1) + match.group(2) + "?v=" + digest(files[name])[:12] + match.group(3)

        revised = pattern.sub(repl, original)
        if original != revised:
            html.write_text(revised, encoding="utf-8")


def check() -> None:
    data = json.loads((OUT / "data.json").read_text(encoding="utf-8"))
    rebuilt = build()
    for key in ("counts", "clusterCounts", "focusCounts", "checked", "overlaps"):
        assert data[key] == rebuilt[key], key
    assert data["attribution"]["url"] == UPSTREAM
    ids = [row["id"] for row in data["organisations"]]
    assert len(ids) == len(set(ids))
    pids = [row["id"] for row in data["people"]]
    assert len(pids) == len(set(pids))
    org_ids = set(ids)
    for tie in data["ties"]:
        assert tie["from"] in org_ids and tie["to"] in org_ids
    people_html = PEOPLE_EN.read_text(encoding="utf-8")
    for row in data["overlaps"]:
        assert f'id="{row["sitePersonId"]}"' in people_html
    pattern = re.compile(r'((?:href|src|data-data)=")([^"]*(?:style\.css|app\.js|data\.json))(?:\?v=[^"]+)?(")')
    files = {
        "style.css": OUT / "style.css",
        "app.js": OUT / "app.js",
        "data.json": OUT / "data.json",
    }
    for html in (OUT / "index.html", ROOT / "zh" / "ai-bio-atlas" / "ecosystem" / "index.html"):
        text = html.read_text(encoding="utf-8")
        assert "pacificdata.ai/bioxai" in text
        assert "Pacific Data" in text
        for match in pattern.finditer(text):
            name = Path(match.group(2)).name
            expected = digest(files[name])[:12]
            assert f"?v={expected}" in match.group(0), html
    print("Ecosystem check passed")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--refresh", action="store_true")
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    if args.check:
        check()
    else:
        write_data(build())
        if args.refresh:
            refresh_assets()
