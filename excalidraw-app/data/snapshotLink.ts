import { loadFromBlob } from "@excalidraw/excalidraw/data/blob";
import {
  base64ToString,
  compressData,
  decompressData,
  stringToBase64,
  toByteString,
} from "@excalidraw/excalidraw/data/encode";
import { generateEncryptionKey } from "@excalidraw/excalidraw/data/encryption";
import { serializeAsJSON } from "@excalidraw/excalidraw/data/json";

import type { exportToBackend } from "./index";

// Leave room below browser URL limits. A messaging app may impose a smaller limit.
const MAX_LINK_LENGTH = 1024 * 1024;

export const createSnapshotLink: typeof exportToBackend = async (
  elements,
  appState,
  files,
) => {
  const encryptionKey = await generateEncryptionKey("string");
  const scene = serializeAsJSON(
    elements.filter((el) => !el.isDeleted),
    appState,
    files,
    "local",
  );
  const payload = await compressData(new TextEncoder().encode(scene), {
    encryptionKey,
  });
  const url = new URL(window.location.pathname, window.location.origin);
  if (
    url.href.length + 40 + Math.ceil(payload.length / 3) * 4 >
    MAX_LINK_LENGTH
  ) {
    return {
      url: null,
      errorMessage:
        "This drawing is too large for a link. Save it as an .excalidraw file to share it.",
    };
  }
  // Keep both the key and the compressed snapshot out of HTTP requests.
  const encoded = stringToBase64(toByteString(payload), true)
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replace(/=+$/, "");
  url.hash = `snapshot=${encryptionKey},${encoded}`;
  return { url: url.href, errorMessage: null };
};

export const readSnapshotLink = async (hash: string) => {
  const match =
    hash.length <= MAX_LINK_LENGTH &&
    /^#snapshot=([\w-]{22}),([\w-]+)$/.exec(hash);
  if (!match) {
    throw new Error("Invalid snapshot link");
  }
  const [, decryptionKey, encoded] = match;
  const bytes = base64ToString(
    encoded.replaceAll("-", "+").replaceAll("_", "/"),
    true,
  );
  const { data } = await decompressData(
    Uint8Array.from(bytes, (char) => char.charCodeAt(0)),
    {
      decryptionKey,
    },
  );
  return loadFromBlob(
    new Blob([data], { type: "application/json" }),
    null,
    null,
  );
};
