import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getPost } from "@/components/blog-posts";
import { tools } from "@/components/tools";

const publicFileExists = (src: string) =>
  existsSync(path.join(process.cwd(), "public", src.replace(/^\/+/, "")));

describe("local public images", () => {
  it("ships the Tech Marketics logo as a local PNG", () => {
    expect(publicFileExists("/images/tech-marketics-logo.png")).toBe(true);
  });

  it("uses a local SVG file for every one of the 16 tool icons", () => {
    expect(tools).toHaveLength(16);
    for (const tool of tools) {
      expect(tool.logo).toMatch(/^\/images\/tools\/.+\.svg$/);
      expect(publicFileExists(tool.logo)).toBe(true);
    }
  });

  it("uses a local WebP file for every one of the 12 blog photos", () => {
    const post = getPost("social-media-marketing-guide");
    if (!post) throw new Error("Social media marketing article is missing");
    const sources = [
      post.cover,
      ...post.body.flatMap((block) => {
        if (block.type === "image") return [block.src];
        if (block.type === "gallery") return block.items.map((item) => item.src);
        return [];
      }),
    ];

    expect(new Set(sources).size).toBe(12);
    for (const src of sources) {
      expect(src).toMatch(/^\/images\/blog\/.+\.webp$/);
      expect(publicFileExists(src)).toBe(true);
    }
  });
});
