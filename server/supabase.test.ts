import { describe, it, expect } from "vitest";

describe("Supabase credentials", () => {
  it("should have VITE_SUPABASE_URL set", () => {
    const url = process.env.VITE_SUPABASE_URL;
    expect(url).toBeDefined();
    expect(url).toContain("supabase.co");
  });

  it("should have VITE_SUPABASE_ANON_KEY set", () => {
    const key = process.env.VITE_SUPABASE_ANON_KEY;
    expect(key).toBeDefined();
    expect(key!.length).toBeGreaterThan(20);
  });

  it("should be able to reach Supabase REST API", async () => {
    const url = process.env.VITE_SUPABASE_URL;
    const key = process.env.VITE_SUPABASE_ANON_KEY;
    if (!url || !key) {
      throw new Error("Supabase credentials not set");
    }
    const res = await fetch(
      `${url}/rest/v1/public_buildings_catalog?limit=1`,
      {
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
        },
      }
    );
    expect(res.status).toBeLessThan(500);
  });
});
