import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const VALID_CATEGORIES = [
  "Sports",
  "Freelancing",
  "Writing",
  "Business",
  "Technology",
  "Health",
  "Government & Defense",
  "Arts & Media",
  "Education",
];

function json(data: unknown, status: number) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

async function hashPassword(password: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(password),
  );
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function verifyAdmin(req: Request, supabase: ReturnType<typeof createClient>): Promise<boolean> {
  const authHeader = req.headers.get("X-Admin-Password") ?? "";
  if (!authHeader) return false;
  const hash = await hashPassword(authHeader);
  const { data, error } = await supabase
    .from("admin_settings")
    .select("value")
    .eq("key", "admin_password_hash")
    .maybeSingle();
  if (error || !data) return false;
  return data.value === hash;
}

function validatePayload(body: Record<string, unknown>): string | null {
  const category = String(body.category ?? "");
  if (!VALID_CATEGORIES.includes(category)) return "Invalid category.";
  if (!String(body.title ?? "").trim()) return "Title is required.";
  const d = new Date(String(body.event_date ?? ""));
  if (isNaN(d.getTime())) return "A valid event date is required.";
  return null;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
  );

  try {
    const url = new URL(req.url);
    const action = url.pathname.split("/").filter(Boolean).pop() ?? "";

    // Routes: POST /admin-api/login, GET /admin-api/opportunities, POST/PUT/DELETE /admin-api/opportunities
    if (action === "login") {
      if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
      const { password } = await req.json();
      const digest = await hashPassword(String(password ?? ""));
      const { data } = await supabase
        .from("admin_settings")
        .select("value")
        .eq("key", "admin_password_hash")
        .maybeSingle();
      if (!data || data.value !== digest) return json({ error: "Incorrect password" }, 401);
      return json({ ok: true });
    }

    if (action !== "opportunities") return json({ error: "Not found" }, 404);

    if (req.method === "GET") {
      const { data, error } = await supabase
        .from("opportunities")
        .select("*")
        .order("event_date", { ascending: true });
      if (error) return json({ error: "Failed to load opportunities" }, 500);
      return json({ opportunities: data ?? [] });
    }

    const authorized = await verifyAdmin(req, supabase);
    if (!authorized) return json({ error: "Unauthorized" }, 401);

    if (req.method === "POST") {
      const body = await req.json();
      const err = validatePayload(body);
      if (err) return json({ error: err }, 400);
      const { data, error } = await supabase
        .from("opportunities")
        .insert({
          category: String(body.category),
          title: String(body.title).trim(),
          description: String(body.description ?? "").trim(),
          event_date: String(body.event_date),
          location: String(body.location ?? "Online").trim() || "Online",
          entry_fee: String(body.entry_fee ?? "Free").trim() || "Free",
          registration_details: String(body.registration_details ?? "").trim(),
          announcement: Boolean(body.announcement),
        })
        .select()
        .maybeSingle();
      if (error) return json({ error: "Failed to create opportunity" }, 500);
      return json({ opportunity: data });
    }

    const id = url.searchParams.get("id");
    if (!id) return json({ error: "Missing id" }, 400);

    if (req.method === "PUT") {
      const body = await req.json();
      const err = validatePayload(body);
      if (err) return json({ error: err }, 400);
      const { data, error } = await supabase
        .from("opportunities")
        .update({
          category: String(body.category),
          title: String(body.title).trim(),
          description: String(body.description ?? "").trim(),
          event_date: String(body.event_date),
          location: String(body.location ?? "Online").trim() || "Online",
          entry_fee: String(body.entry_fee ?? "Free").trim() || "Free",
          registration_details: String(body.registration_details ?? "").trim(),
          announcement: Boolean(body.announcement),
        })
        .eq("id", id)
        .select()
        .maybeSingle();
      if (error) return json({ error: "Failed to update opportunity" }, 500);
      return json({ opportunity: data });
    }

    if (req.method === "DELETE") {
      const { error } = await supabase
        .from("opportunities")
        .delete()
        .eq("id", id);
      if (error) return json({ error: "Failed to delete opportunity" }, 500);
      return json({ ok: true });
    }

    return json({ error: "Method not allowed" }, 405);
  } catch (_err) {
    return json({ error: "Unexpected server error" }, 500);
  }
});
