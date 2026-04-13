import { Router } from "express";
import { supabase } from "../config/supabase.js";

const router = Router();

// GET /api/blog — published posts
router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// GET /api/blog/:slug
router.get("/:slug", async (req, res) => {
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", req.params.slug)
    .eq("published", true)
    .single();
  if (error) return res.status(404).json({ error: "Post not found" });
  res.json(data);
});

// POST /api/blog — create post (admin)
router.post("/", async (req, res) => {
  const { title, slug, excerpt, content, category, featured_image_url, published } = req.body;
  const { data, error } = await supabase.from("blog_posts").insert({
    title, slug, excerpt, content, category,
    featured_image_url, published: published || false,
  }).select().single();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});

// PUT /api/blog/:id — update post (admin)
router.put("/:id", async (req, res) => {
  const { data, error } = await supabase
    .from("blog_posts")
    .update(req.body)
    .eq("id", req.params.id)
    .select()
    .single();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// DELETE /api/blog/:id (admin)
router.delete("/:id", async (req, res) => {
  const { error } = await supabase.from("blog_posts").delete().eq("id", req.params.id);
  if (error) return res.status(500).json({ error: error.message });
  res.status(204).send();
});

export default router;
