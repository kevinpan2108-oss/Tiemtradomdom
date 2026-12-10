#!/bin/sh
# Ghép giao diện (src/a.html) và các module JavaScript thành index.html + tea.html.
# Thứ tự module quan trọng: các module sau bọc lại hàm của module trước.
set -eu
cd "$(dirname "$0")"

MODULES="b.js c.js story.js forest.js life.js"

for m in $MODULES; do
  [ -f "src/$m" ] || { echo "Thiếu module src/$m" >&2; exit 1; }
done

build() {
  target="$1"
  temp="${target}.tmp"
  {
    cat src/a.html
    echo "<script>"
    for m in $MODULES; do cat "src/$m"; echo; done
    echo "</script>"
  } > "$temp"
  mv "$temp" "$target"
}

build index.html
build tea.html

# Kiểm tra cú pháp JavaScript nếu có Node.
if command -v node >/dev/null 2>&1; then
  node -e '
    const fs=require("fs");
    const h=fs.readFileSync("index.html","utf8");
    const m=h.match(/<script>([\s\S]*)<\/script>\s*$/);
    if(!m){console.error("Không tìm thấy khối script");process.exit(1)}
    try{new Function(m[1])}catch(e){console.error("Lỗi cú pháp JavaScript:",e.message);process.exit(1)}
    console.log("Build OK:",h.length,"bytes, cú pháp JavaScript hợp lệ");
  '
fi
