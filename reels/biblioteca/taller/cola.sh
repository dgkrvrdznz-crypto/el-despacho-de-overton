#!/bin/bash
# cola.sh <hilo>: reparte la lista entre procesos con un cerrojo; deja cada pieza final en ../fin
W=${TALLER:-/home/user/w}; cd $W/taller; export SAL=$W/fin HILOS=2
while true; do
  exec 9>cola.lock; flock 9; L=$(head -1 cola.txt); sed -i 1d cola.txt; flock -u 9
  [ -z "$L" ] && break; set -- $L
  case $1 in ban.py) export ESC=.8 MUES=20;; ico.py) export ESC=.67 MUES=20;; *) export ESC=.75 MUES=24;; esac
  ../v/bin/python $* 2>&1 | grep -E "^OK|Error|line" >> cola.log
done
