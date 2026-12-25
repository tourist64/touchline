#!/bin/bash
# Builds Google's engine into site/engine.wasm. Needs Emscripten: em++ on the path, or EMXX pointing at it.
set -e
cd "$(dirname "$0")"; EMXX=${EMXX:-em++}; O=${OUT:-build}; mkdir -p "$O"
PORTS="-sUSE_SDL=2 -sUSE_SDL_TTF=2 -sUSE_SDL_IMAGE=2 -sUSE_SDL_GFX=2 -sSDL2_IMAGE_FORMATS=bmp,png,jpg"
FLAGS="-std=c++17 -O3 -fno-math-errno -fno-trapping-math -fexceptions -Isrc -Isrc/cmake $PORTS -w"
SRC=$( (find src -name '*.cpp' ! -name opengl_renderer3d.cpp ! -name backtrace.cpp; echo bridge.cpp) | sort)
export EMXX FLAGS O
one() { f=$1; o="$O/$(echo "$f" | tr / _).o"; [ "$o" -nt "$f" ] && [ -z "$ALL" ] || $EMXX $FLAGS -c "$f" -o "$o"; }
export -f one
echo "$SRC" | xargs -P "${JOBS:-4}" -I{} bash -c 'one {}'
[ -n "$NOLINK" ] || $EMXX $FLAGS "$O"/*.o -o "$O/engine.mjs" -sMODULARIZE -sEXPORT_ES6 -sENVIRONMENT=web,worker,node -sALLOW_MEMORY_GROWTH -sINITIAL_MEMORY=128mb -sSTACK_SIZE=4mb -sFORCE_FILESYSTEM -sEXPORTED_RUNTIME_METHODS=FS,HEAPF32,HEAP32,HEAPU8,UTF8ToString,stringToUTF8 -sEXPORTED_FUNCTIONS=_malloc,_free -sEXIT_RUNTIME=0
