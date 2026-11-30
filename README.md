# HEIRLINE

A 2 to 4 player strategy card game of Bloodlines, secrets and Signal, set in the city of Elarion.

Play it in your browser: https://dsjjenk14.github.io/heirline/

On a phone, open the link and choose "Add to Home Screen" to install it like an app.

## Online play

Online rooms connect players directly to each other (WebRTC). There's no game server: the host's device runs the game, and public Nostr relays only help the devices find each other. `p2p.js` is built from `p2p-source.mjs` with Trystero:

    npm install trystero esbuild
    npx esbuild p2p-source.mjs --bundle --format=iife --minify --target=es2020 --outfile=p2p.js
