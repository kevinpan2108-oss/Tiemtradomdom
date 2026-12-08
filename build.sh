#!/bin/sh
set -eu
cd "$(dirname "$0")"

build() {
  target="$1"
  temp="${target}.tmp"
  {
    cat src/a.html
    echo "<script>"
    cat src/b.js src/c.js src/story.js src/forest.js
    echo "</script>"
  } > "$temp"
  mv "$temp" "$target"
}

build index.html
build tea.html
