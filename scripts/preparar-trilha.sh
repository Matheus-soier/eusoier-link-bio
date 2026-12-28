#!/bin/sh
# Prepara apenas um arquivo de áudio local autorizado para uso na página.
set -eu
# O ganho fica no arquivo para funcionar inclusive em celulares que ignoram audio.volume.
filtro='loudnorm=I=-24:LRA=20:TP=-8,volume=-8dB'
if [ "${1:-}" = "--legacy" ]; then
  shift
  # Legacy (Slowed down) mede -5,5 LUFS. Ganho fixo para chegar a -32 LUFS.
  # O trecho começa em 0:04 e termina antes do silêncio final em cada volta.
  filtro='atrim=start=4:end=160.275,asetpts=PTS-STARTPTS,afade=t=in:d=0.025,afade=t=out:st=156.2:d=0.075,volume=-26.5dB'
fi
if [ "$#" -ne 1 ] || [ ! -f "$1" ]; then
  printf '%s\n' 'Informe um arquivo de áudio local.' >&2
  exit 1
fi
base=$(cd "$(dirname "$0")/.." && pwd)
target="$base/public/cofre-dos-virais/trilha-baixa.m4a"
if [ -e "$target" ]; then
  printf '%s\n' 'Já existe uma trilha no projeto. Preserve a versão atual antes da troca.' >&2
  exit 1
fi
tmp=$(mktemp -d)
trap 'rm -f "$tmp/trilha.m4a"; rmdir "$tmp"' EXIT
ffmpeg -nostdin -hide_banner -loglevel error -xerror -protocol_whitelist file \
  -i "$1" -map 0:a:0 -vn -map_metadata -1 -map_chapters -1 \
  -af "$filtro" \
  -ar 44100 -ac 2 -c:a aac -b:a 128k -movflags +faststart "$tmp/trilha.m4a"
test -s "$tmp/trilha.m4a"
cp -n "$tmp/trilha.m4a" "$target"
