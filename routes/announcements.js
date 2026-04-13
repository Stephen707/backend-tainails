import { Router } from "express";
import { supabase } from "../config/supabase.js";

const router = Router();

// GET /api/announcements — active announcements
router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("announcements")
    .select("*")
    .eq("active", true)
    .order("created_at", { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// POST /api/announcements (admin)
router.post("/", async (req, res) => {
  const { title, content, type, active, starts_at, ends_at } = req.body;
  const { data, error } = await supabase.from("announcements").insert({
    title, content, type: type || "info",
    active: active !== false, starts_at, ends_at,
  }).select().single();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});

// PUT /api/announcements/:id (admin)
router.put("/:id", async (req, res) => {
  const { data, error } = await supabase
    .from("announcements")
    .update(req.body)
    .eq("id", req.params.id)
    .select()
    .single();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// DELETE /api/announcements/:id (admin)
router.delete("/:id", async (req, res) => {
  const { error } = await supabase.from("announcements").delete().eq("id", req.params.id);
  if (error) return res.status(500).json({ error: error.message });
  res.status(204).send();
});

export default router;
