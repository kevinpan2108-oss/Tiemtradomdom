#!/bin/sh
cd /home/claude/tea
{ cat src/a.html; echo "<script>"; cat src/b.js src/c.js; echo "</script>"; } > tea.html
