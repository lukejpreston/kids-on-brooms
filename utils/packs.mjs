import fs from "node:fs";
import path from "node:path";
import { compilePack, extractPack } from "@foundryvtt/foundryvtt-cli";

const PACK_DEST = "packs";
const PACK_SRC = "packs/_source";

const action = process.argv[2];

if ( action === "pack" ) {
  for ( const entry of fs.readdirSync(PACK_SRC, { withFileTypes: true }) ) {
    if ( !entry.isDirectory() ) continue;
    await compilePack(path.join(PACK_SRC, entry.name), path.join(PACK_DEST, entry.name), { yaml: true, recursive: true });
  }
} else if ( action === "unpack" ) {
  for ( const entry of fs.readdirSync(PACK_DEST, { withFileTypes: true }) ) {
    if ( !entry.isDirectory() || entry.name === "_source" ) continue;
    await extractPack(path.join(PACK_DEST, entry.name), path.join(PACK_SRC, entry.name), { yaml: true, clean: true });
  }
}
