#!/bin/bash
# usage: rend.sh <round>
cd D:/AP-par/leak32-wt
export GEOMETRY_NODE_MODULES=$(cat D:/AP-par/out/leak32/gnm.txt); export GEOMETRY_WORKER_TIMEOUT_MS=30000; export GEOMETRY_BROWSER_EXECUTABLE="C:/Program Files/Google/Chrome/Application/chrome.exe"
node archive/tools/geometry-equation/production/render-plan.mjs --manifest D:/AP-par/out/leak32/r$1/pk --out D:/AP-par/out/leak32/r$1/out > D:/AP-par/out/leak32/r$1/render.log 2>&1
tail -3 D:/AP-par/out/leak32/r$1/render.log
