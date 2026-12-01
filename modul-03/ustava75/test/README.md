# Záťažový test (40 hráčov)

```bash
npm i playwright aedes@0.51 websocket-stream ws
node fbmock.js &          # napodobenina Firebase REST na 127.0.0.1:8899
node mqbroker.js &        # MQTT cez WebSocket na 127.0.0.1:8888
(cd .. && python3 -m http.server 8770 &)
node zataz_40.js 40 '&fb=http://127.0.0.1:8899'
node zataz_40.js 40 '&mq=ws://127.0.0.1:8888'
```
Meria: čas pripojenia 40 hráčov, rozoslanie zmeny fázy, obnovenie stránky hostiteľa.
Výsledok 1. 12. 2026: Firebase 40/40 do 2,9 s; MQTT 40/40 do 3,8 s; fáza do 0,3 s; po reloade 40/40.
