# -*- coding: utf-8 -*-
"""PLATEAU 札幌市（2020年度）の地下街モデル（ubld）から、地下街の床を真上から見た形を作り、JSON で出す。

周辺の地図の地下街（website/map/chika.js の plateau）の元データ。出力を chika.js の plateau に貼る。
  python -P tools/plateau-chika.py <64414278_ubld_6697_op.gml> > plateau.json

元データ（ZIP は 2.7GB。中の udx/ubld/64414278_ubld_6697_op.gml 1つだけを使う。リポジトリには入れない）：
  3D都市モデル（Project PLATEAU）札幌市（2020年度） CityGML（v4）
  https://www.geospatial.jp/ckan/dataset/plateau-01100-sapporo-shi-2020
必要なもの：shapely（pip install --user shapely）
"""

import json
import sys
import xml.etree.ElementTree as ET

from shapely import MultiPolygon, Polygon, set_precision, unary_union

GML = "{http://www.opengis.net/gml}"
BLDG = "{http://www.opengis.net/citygml/building/2.0}"
SEAM = 2e-6  # 床の面どうしのすき間（約0.2m）を埋めるために、広げてから合わせて戻す幅（度）
SIMPLIFY = 3e-6  # 形を簡単にする許容（約0.3m）
MIN_AREA = 2e-10  # これより小さい面（約2m²）は捨てる（度²）


def floors(path):
    """床（FloorSurface）の多角形を、[経度, 緯度] の2Dで返す（EPSG:6697 は 緯度, 経度, 高さ の順）"""
    root = ET.parse(path).getroot()
    for f in root.iter(BLDG + "FloorSurface"):
        for pl in f.iter(GML + "posList"):
            v = list(map(float, pl.text.split()))
            ring = [(v[i + 1], v[i]) for i in range(0, len(v), 3)]
            p = Polygon(ring)
            if p.is_valid and p.area > 0:
                yield p
            elif not p.is_valid:
                p = p.buffer(0)
                if p.area > 0:
                    yield p


def main():
    shape = unary_union([p.buffer(SEAM, join_style="mitre") for p in floors(sys.argv[1])]).buffer(-SEAM, join_style="mitre")
    shape = set_precision(shape.simplify(SIMPLIFY), 1e-6)
    parts = list(shape.geoms) if isinstance(shape, MultiPolygon) else [shape]
    out = []
    for p in parts:
        if p.area < MIN_AREA:
            continue
        rings = [p.exterior] + [r for r in p.interiors if Polygon(r).area >= MIN_AREA]
        out.append([[[round(x, 6), round(y, 6)] for x, y in r.coords] for r in rings])
    json.dump(out, sys.stdout, separators=(",", ":"))
    print(f"{len(out)} 面・{sum(len(r) for p in out for r in p)} 点", file=sys.stderr)


if __name__ == "__main__":
    main()
