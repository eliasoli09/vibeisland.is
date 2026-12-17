#!/bin/sh
# Allt frá hráum gögnum að spjöldum. Breyttu slóðunum ef gögnin flytjast.
set -e
cd "$(dirname "$0")"
G="$HOME/Vibeisland.is/tikitakatoe-gogn"; L="$HOME/FH leikmenn"
[ "$1" = "saekja" ] && python3 saekja.py "$G"
[ -f "$G/ksi-lidstjorn.json" ] || python3 ksi_thjalfarar.py "$G/ksi-lidstjorn.json" "$L/aldur-saga/cache/ksi" "$L/leikskyrslur/cache/ksi"
python3 ksi.py "$G" "$L/leikskyrslur/gogn" "$L/aldur-saga/gogn" > "$G/ksi.log"
python3 byggja.py "$G" "$L/leikskyrslur/gogn/tmd" "$L/landslid-aldur/gogn" "$L/aldur-saga/gogn" ../../public/projects/tikitakatoe
node spjold.mts 400
