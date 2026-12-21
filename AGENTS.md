SNOW MIKU 2027の非公式Webアプリ（ビルド不要の静的サイト。本体はwebsite/）。ここには文書の引き方と、作業時のルールだけを書く。

文書の引き方
・全体の構成・技術仕様：document/technicalSpec.md。長いので、先頭の「やりたいこと」の表で節を決めて、その節だけを読む。
・グッズガチャの仕様：document/gachaSpec.md（変えたいときに見る所・壊しやすい所の表がある）。目的・決めた理由・未決事項はdocument/goodsGachaPlan.md。
・残りのタスク・食い違い：document/sm27progress.md。
・済んだタスクの履歴：document/sm27done.md。経緯を調べるときだけ読む（書いてあるファイル名や動きは当時のもの）。
・告知素材（OGP・紹介動画・SNSの画像）の見た目：document/promoDesign.md。
・利用者向けの案内：README.md。

全般
・文節に半角スペースを入れないこと。コードはこの限りではない。
・official/は著作物なのでコミット禁止。文章は書き写さず、使ってよいのはカラーパレットと事実のみ（画像は次の項目）。
・公式の画像は、原則リポジトリに保管しない。使うときは端末で公式サイトから取得して表示する（その都度の取得とキャッシュは可）。例外として、事実と情報が主体の画像（案内図・運行ダイヤ・フロアマップ）は保管してよい。出典を示す。
・ドキュメント、コード、ユーザーの返答や希望の食い違いを見つけたら、どれかに寄せず、すべて挙げ、判断を待つ。
・pushしない。ユーザーがF5（.vscode/launch.jsonのDeploy）でまとめてpushする。
・サイト名や説明文を変えたら、website/index.htmlのtitle/metaも直す。
・その年だけのデータ・画像はwebsite/assets/2027/に置く（年に関係ないものは置かない）。
・website/assets/img/とwebsite/assets/2027/img/のPNGを置き換えたら、document/technicalSpec.mdの手順でPNG-8に減色する。
・タスク（これから・食い違い）はdocument/sm27progress.mdに書き、済んだらdocument/sm27done.mdの一番上へ移す。仕様や経緯はタスクに書かない。
・アプリ全体の構成・技術仕様・注意はdocument/technicalSpec.md、グッズガチャはdocument/gachaSpec.mdに書く。1つの項目に詰め込まず、長くなったら箇条書きに分ける。今の仕様だけを書き、変えたら古い記述を消す。
・不要なセカンダリラベルや説明を避ける。レイアウトに説明させる。
・gitのメールアドレスは公開のままで問題ない。

姉妹プロジェクト（hokkaido_delay/）
・運行情報はhokkaido_delay/の別リポジトリ。作業するときはhokkaido_delay/AGENTS.mdに従う。
・このリポジトリから運行情報のファイルを参照・読み込みしない（リンクと、サイドバーから公開URLをiframeで開くことと、手元（localhost・127.0.0.1・tailscaleの*.ts.net）で開いたときだけ手元のhokkaido_delay/website/をiframeで開くことと、.vscode/launch.jsonの一括デプロイは可）。
・デザインはサイトごとに決める。base.cssを変えても、運行情報（hokkaido_delay/）は合わせない（2026-11-19に分けた）。

PWA・キャッシュ
・オフライン保存するファイルの一覧はwebsite/precache.jsの1か所だけに持つ。
・ファイルを追加・削除したら、precache.jsを更新し、website/sw.jsのVERSIONを上げる。
・更新ボタンとsw.jsのキャッシュ方針はdocument/technicalSpec.mdの「PWA・キャッシュ・更新」の仕様を崩さない。
・website/test_で始まるフォルダ（試験ページ）もPWAの対象外。キャッシュしない。
・グッズガチャ（website/goods/gacha/）は、正式な入口を置くまでprecache.jsに入れない（グッズのフッターの「ガチャ（仮）」は入口に数えない。実行時のキャッシュには入ってよい）。
