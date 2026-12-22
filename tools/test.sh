#!/bin/sh
# Runs every part of the visitor test, a few at a time. URL=http://127.0.0.1:4220 sh tools/test.sh
cd "$(dirname "$0")/.."; mkdir -p .autonomy; rm -f .autonomy/t-*.txt
run(){ node tools/test.mjs "$1" $2 > ".autonomy/t-$1-$2.txt" 2>&1 & }
run flows; run flows phone; run fallback phone; run sets-a phone; wait; run habits; run habits phone; run sets-b phone; run fallback; wait; run sets-a; run sets-b; run pace; run pace phone; wait; run walk; run walk phone; run closeup; run closeup phone; wait; run offline; run offline phone; run access; run access phone; wait; run slow; run slow phone; wait
cat .autonomy/t-*.txt; ! grep -q "FAIL\|Error" .autonomy/t-*.txt
