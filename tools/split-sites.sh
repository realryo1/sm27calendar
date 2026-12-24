#!/usr/bin/env bash
# 公開先ごとに分ける（deploy-pages.yml と、手元の試験 tools/test-sites.mjs で共用）。
# 使い方：bash tools/split-sites.sh <新しいドメイン用のフォルダ> <github.io用のフォルダ>
#   1つ目のフォルダ（website/ の写し）をそのまま新しいドメイン用に書き換え、2つ目に github.io 用を作る。
# precache.js の SM27_SITE（サイドバー・保存する範囲・引っ越しの案内）・新ドメインの manifest.webmanifest の id（"/"）を書き換える。
# github.io は OGP とインストール（マニフェスト）を消し、sw.js を解除用（tools/sw-pages.js）に差し替える（PWA は新しいドメインだけ）。
# github.io のホーム画面のアイコン（apple-touch-icon）は今のアイコン（icon-calendar-512.png）のままにする（新しいドメインは icon-app-512.png）。
set -euo pipefail
APP="$1"
PAGES="$2"
TOOLS="$(cd "$(dirname "$0")" && pwd)"

rm -rf "$PAGES"
cp -r "$APP" "$PAGES"
sed -i 's#"id": "/sm27calendar/"#"id": "/"#' "$APP/manifest.webmanifest"
grep -q '"id": "/"' "$APP/manifest.webmanifest"
sed -i 's/^self.SM27_SITE = "dev";/self.SM27_SITE = "app";/' "$APP/precache.js"
sed -i 's/^self.SM27_SITE = "dev";/self.SM27_SITE = "pages";/' "$PAGES/precache.js"
grep -q 'SM27_SITE = "app"' "$APP/precache.js"
grep -q 'SM27_SITE = "pages"' "$PAGES/precache.js"
sed -i '/<!-- OGP:start -->/,/<!-- OGP:end -->/d; /<!-- PWA:start -->/,/<!-- PWA:end -->/d' "$PAGES/index.html"
! grep -q -E 'property="og:|name="twitter:|<link rel="manifest"' "$PAGES/index.html"
sed -i '/<!-- OGP:start -->/,/<!-- OGP:end -->/d' "$PAGES/goods/gacha/index.html"
! grep -q -E 'property="og:|name="twitter:' "$PAGES/goods/gacha/index.html"
rm -f "$PAGES/manifest.webmanifest" "$PAGES/manifest-dev.webmanifest" "$PAGES/vercel.json" "$PAGES/llms.txt"
printf 'User-agent: *\nDisallow: /\n' > "$PAGES/robots.txt"
cp "$TOOLS/sw-pages.js" "$PAGES/sw.js"
sed -i 's#rel="apple-touch-icon" href="assets/img/icon-app-512.png"#rel="apple-touch-icon" href="assets/img/icon-calendar-512.png"#' "$PAGES/index.html"
grep -q 'href="assets/img/icon-calendar-512.png"' "$PAGES/index.html"
echo "split-sites: OK"
