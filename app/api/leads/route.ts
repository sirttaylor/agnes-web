import { supabase } from "@/lib/supabase";

export async function GET(request: Request) {
  const secret = request.headers.get("x-agnes-secret");
  if (!secret || secret !== process.env.AGNES_LEADS_SECRET) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("website_leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Leads API:", error);
    return Response.json({ error: "Could not fetch leads" }, { status: 500 });
  }

  return Response.json({ leads: data ?? [] });
}
