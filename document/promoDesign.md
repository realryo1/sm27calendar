# 告知素材のデザインシステム

アプリの外で見せる素材（OGP画像・紹介動画・SNSに載せる画像）の見た目をそろえるための決まり。アプリの中の配色は`website/assets/2027/theme.css`にあり、ここではそれを告知素材にどう使うかだけを書く。

## 元データ

|素材|元HTML|大きさ|書き出し先|
|---|---|---|---|
|OGP画像|`tools/ogp.html`|1200×630|`website/assets/img/ogp.png`|
|グッズガチャのOGP画像|`tools/ogp-gacha.html`|1200×630|`website/assets/img/ogp-gacha.png`|
|紹介動画（15秒）|`tools/teaser/index.html`（`render.mjs`で書き出す）|1920×1080・60fps|`dist/sm27app-teaser-15s.mp4`|
|SNS用の画像|`dist/<名前>/index.html`（コミットしない）|1920×1080|同じフォルダの`.png`|

静止画は、Chromeのヘッドレスで撮る。

```sh
chrome --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1920,1080 \
  --virtual-time-budget=5000 --screenshot=<出力.png> file:///<元HTML>
```

`--virtual-time-budget`を付けないと、Webフォントが読み込まれる前に撮られる。

## 色

`theme.css`のパレットから、次の色だけを使う。

|名前|値|使いどころ|
|---|---|---|
|ink|`#4F458F`|本文・数値|
|ink-deep|`#2C2459`|見出し・いちばん強い数値|
|pink|`#DD67E2`|キッカー・強調|
|violet|`#9185DE`|矢印・副の強調|
|violet-l|`#BFB5FF`|線・点線の枠|
|violet-ll|`#F4F1FF`|背景の地|
|pink-l|`#F7BFFF`|背景のにじみ|
|orange|`#F2A31B`|グッズの色（アプリのアイコンのグッズのタイルと同じ）。白地の小さい文字は`#9C5E00`|

- **brand-grad**：`linear-gradient(135deg, #9185DE 0%, #DD67E2 100%)`。主役の数値・バー・ピル・番号の丸に使う。
- **gold-grad**：`theme.css`の`--gold-grad`と同じ`linear-gradient(90deg, #736B32 0%, #D9CA5E 20%, #FFFFFF 30%, #D9CA5E 50%, #736B32 90%)`。画面の下端の帯だけに使う。
- **ガチャのパックの色**：グッズガチャの素材でパックを描くときだけ、`pack3d.js`の`THEMES`・`OUTLINE`の色を使う。変えたら`tools/ogp-gacha.html`も直して書き出し直す。
- **文字の薄さ**：ink（`#4F458F`）の不透明度で段階をつける。補足は.6〜.7、HUDは.45〜.55。

## 背景

アプリのHP（`base.css`）と同じ、にじみのある薄紫を使う。

```css
background:
  radial-gradient(circle at 10% 0%, #F7BFFF 0, transparent 40%),
  radial-gradient(circle at 100% 20%, #BFB5FF 0, transparent 35%),
  #f4f1ff;
```

- 下端にgold-gradの帯を敷く。高さは10px。
- OGP画像だけは、横長の1200×630に合わせて、にじみを`circle at 8% 0%`（45%まで）と`circle at 100% 100%`（50%まで）に置く。数字もOutfitを使わず、Dela Gothic Oneにする。
- 余白に白い❄をいくつか散らす（不透明度.9、紫のにじみ`0 0 18px rgb(145 133 222 / .35)`）。大きさはまちまちにし、文字やカードには重ねない。
- ダークは`#120f21`の地に`#5c2c66`・`#433b6e`のにじみ（ティザーのダークの場面）。

## 文字

|役割|書体|太さ・大きさ（1920×1080）|
|---|---|---|
|キッカー（日本語）|Dela Gothic One|34px・字間.08em・pink|
|キッカー（英語）|Outfit|800・26px・字間.2em。前に48×4pxのbrand-gradの線|
|見出し|Noto Sans JP|900・64〜76px・行間1.2〜1.25・ink-deep|
|本文・カードの見出し|Noto Sans JP|700〜900・25〜34px|
|数値・英字|Outfit|700〜800。主役の数値は240px・行間.82・字間-.03em、単位は半分の大きさ|
|HUD|Outfit|700・17〜18px・字間.2em|

- `font-feature-settings: "palt"`で約物を詰める。
- 読み込みは`Dela+Gothic+One`、`Noto+Sans+JP:wght@500;700;900`、`Outfit:wght@500;700;800`。

## 部品

- **HUD**：上端の左右（端から72px、上から46px）。左はbrand-gradの丸（10px・ピンクの光）と`SNOWMIKU2027 UNOFFICIAL APP`、右は版や日付などの補足。
- **主役の数値**：brand-gradで塗った文字（`background-clip: text`）に、ピンクの影`drop-shadow(0 14px 30px rgb(221 103 226 / .25))`。横の補足は数値の上下の真ん中にそろえる。
- **すりガラスのカード**：白.72の地、白.9の1pxの縁、角丸36px、影`0 20px 50px rgb(79 69 143 / .14)`と内側の白いハイライト。並べるときは高さをそろえる。
- **ピル**：角丸999px。強い方はbrand-grad・白文字・ピンクの影、弱い方は白地・violet-lの2pxの縁・violetの文字。
- **前後の比較バー**：前は白.7の地にviolet-lの点線の枠、後はbrand-grad。減った分はピンクの斜線（`repeating-linear-gradient(135deg, …)`）で、数値は書かない。カードの中の小さい比較は、高さ14pxの2本の線（前はviolet.25、後はbrand-grad）。
- **番号つきの列挙**：36pxのbrand-gradの丸に白いOutfitの数字。1項目を1行に収める。

## 書き方

- 同じ数値を2か所に書かない。バーの長さや斜線など、形で伝えられるものは文字にしない。
- 補足は、計測条件などの事実だけを左下に小さく書く。
- 文はカードの幅で1行に収まる長さにし、折り返すなら言い換えて短くする。
