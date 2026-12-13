import { API } from "@excalidraw/excalidraw/tests/helpers/api";
import { MIME_TYPES } from "@excalidraw/common";

import type { DataURL } from "@excalidraw/excalidraw/types";
import type { FileId } from "@excalidraw/element/types";

import { createSnapshotLink, readSnapshotLink } from "../data/snapshotLink";

describe("showcase snapshot links", () => {
  it("preserves the project path, image border and only the visible drawing's files", async () => {
    const previous = window.location.href;
    window.history.replaceState({}, "", "/excalitabs/?test=1#old");
    try {
      const image = API.createElement({ type: "image", fileId: "visible" });
      const deleted = API.createElement({
        type: "image",
        fileId: "removed",
        isDeleted: true,
      });
      const file = {
        id: "visible" as FileId,
        dataURL: "data:image/png;base64,AQID" as DataURL,
        mimeType: MIME_TYPES.png,
        created: 1,
      };
      const { url } = await createSnapshotLink(
        [{ ...image, showBorder: true }, deleted],
        {},
        { visible: file, removed: { ...file, id: "removed" as FileId } },
      );
      const link = new URL(url!);
      expect(link.pathname).toBe("/excalitabs/");
      expect(link.search).toBe("");
      expect(link.hash).toMatch(/^#snapshot=/);
      const scene = await readSnapshotLink(link.hash);
      expect(scene.elements).toHaveLength(1);
      expect(scene.elements[0]).toMatchObject({
        fileId: "visible",
        showBorder: true,
      });
      expect(Object.keys(scene.files)).toEqual(["visible"]);
      expect(scene.files.visible.dataURL).toBe(file.dataURL);
    } finally {
      window.history.replaceState({}, "", previous);
    }
  });

  it("rejects a truncated link", async () => {
    await expect(readSnapshotLink("#snapshot=broken")).rejects.toThrow();
  });
});
