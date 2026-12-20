# SNOWMIKU2027非公式アプリ

2027年2月4日（木）〜7日（日）に開催されるSNOW MIKU 2027の予定・会場マップ・グッズ一覧・運行情報をまとめた非公式Webアプリです。

**公開URL**：[https://sm27app.realryo1.jp/](https://sm27app.realryo1.jp/)

> 本アプリは非公式です。情報の正確性には留意していますが、最新情報や最終的な判断は公式サイト等をご確認のうえ、利用者ご自身で行ってください。

## できること

- **会場別カレンダー**
  メインイベント（ウイングベイ小樽）・LIVE・Digital Stars・チ・カ・ホ・ファン主催ライブ・雪ミク電車の予定を時間軸で一覧できます。二本指での拡大縮小や、会場列の並べ替え・表示切り替え、予定タップでの詳細確認に対応しています。
- **雪ミク電車の在線予測**
  公式運行ダイヤをもとに、札幌市電を走る雪ミク電車の現在位置や次の発車時刻を予測表示します。日時を指定して確認することもできます。
- **会場マップ・周辺の地図**
  札幌・小樽エリアの会場位置や鉄道路線、雪ミク電車の現在位置を地図で確認できます。ウイングベイ小樽・チ・カ・ホの会場マップにも切り替えられます。
- **グッズ一覧・ほしいものリスト**
  売り場ごと・出展企業ごとにグッズを探せます。気になる品に♡を付けてほしいものリストを作成でき、合計金額の確認、共有リンクの作成、PDF（QRコード付き）や画像での保存が可能です。
- **北海道の運行情報**
  姉妹サイト「[北海道運行情報](https://realryo1.github.io/hokkaido_delay/)」をアプリ内のタブに統合。すぐ確認できます。

## 便利な使い方

- **ホーム画面に追加（PWA対応）**
  スマートフォンのブラウザからホーム画面に追加すると、アプリのように全画面で素早く開けます。
- **オフライン閲覧**
  一度開いたカレンダー・グッズ・会場マップは端末に保存され、電波の弱い会場内でも閲覧できます。周辺の地図も、画面下の「保存」ボタンから小樽〜札幌〜新千歳〜苫小牧エリアを事前にダウンロードしておけます（運行情報の確認には通信が必要です）。
- **情報の更新**
  カレンダー右上の「更新」ボタンを押すと、アプリ内のイベントやグッズのデータを最新の状態に更新できます。

## 注意事項

- 本プロジェクトはSNOW MIKU公式および初音銀華祭とは無関係です。
- 初音銀華祭2027（非公式ファンメイドライブ）は北海道大学ボーカロイド同好会様からの掲載許可を頂いています。
- キャラクターや公式コンテンツに関する権利は各権利者に帰属します。

## プライバシー

- ほしいものリストや表示の設定は、端末の中のみに保存されます。運営者には送られません。
- アクセス解析のツール・広告・cookieは使っていません。公開先のサーバー（Vercel・GitHub Pages）には、通常のアクセス記録が残ります。
- 表示のため、フォント（Google Fonts）・ライブラリ（cdnjs）・地図（OpenFreeMap）の外部サービスと通信します。

## ライセンス・出典

本アプリのコードとデータは[MITライセンス](LICENSE)です。ただし、公式の案内図・運行ダイヤ・フロアマップの画像と、OpenStreetMap・PLATEAUのデータを含む路線図・地下街のデータは対象外です（[LICENSE](LICENSE)の末尾に一覧）。

本アプリでは以下の外部データ・ライブラリ・フォントを使用しています。

- **地図データ**：[OpenStreetMap](https://www.openstreetmap.org/copyright)（ODbL）／[OpenFreeMap](https://openfreemap.org/)・[OpenMapTiles](https://openmaptiles.org/)
- **地下街の形**：国土交通省「[3D都市モデル（Project PLATEAU）札幌市（2020年度）](https://www.geospatial.jp/ckan/dataset/plateau-01100-sapporo-shi-2020)」の地下街モデルと、OpenStreetMapの地下通路をもとに、目視で手直し・簡略化して作成（[PLATEAU Site Policy](https://www.mlit.go.jp/plateau/site-policy/)）。実際の地下街と細部は異なります
- **ライブラリ**：[MapLibre GL JS](https://maplibre.org/)（BSD-3-Clause）、[qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator)（MIT）、[html2canvas](https://html2canvas.hertzen.com/)（MIT）、[three.js](https://threejs.org/)（MIT）
- **フォント**：[Dela Gothic One](https://fonts.google.com/specimen/Dela+Gothic+One)（SIL Open Font License 1.1）

## お問い合わせ

不具合の報告やご要望などは、以下までご連絡ください。

- X（旧Twitter）：[@realryo1](https://x.com/realryo1)（DM・リプライ）
- メール：realryo1アットマークジーメールドットコム（検索避け表記）

---

開発・技術仕様については[document/technicalSpec.md](document/technicalSpec.md)を参照してください。
