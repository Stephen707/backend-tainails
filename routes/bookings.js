import { Router } from "express";
import { supabase } from "../config/supabase.js";

const router = Router();

// GET /api/bookings — list all bookings (for admin)
router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .order("booking_date", { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// GET /api/bookings/availability?date=YYYY-MM-DD&technician_id=t1
router.get("/availability", async (req, res) => {
  const { date, technician_id } = req.query;
  if (!date || !technician_id) return res.status(400).json({ error: "date and technician_id required" });

  const { data, error } = await supabase
    .from("bookings")
    .select("booking_time")
    .eq("booking_date", date)
    .eq("technician_id", technician_id);

  if (error) return res.status(500).json({ error: error.message });
  const bookedTimes = (data || []).map((b) => b.booking_time);
  res.json({ date, technician_id, booked_times: bookedTimes });
});

// POST /api/bookings — create a booking
router.post("/", async (req, res) => {
  const {
    service_id, service_name, length_option,
    technician_id, technician_name,
    booking_date, booking_time,
    client_name, client_whatsapp,
    price, deposit_paid, design_image_url,
  } = req.body;

  const { data, error } = await supabase.from("bookings").insert({
    service_id, service_name, length_option,
    technician_id, technician_name,
    booking_date, booking_time,
    client_name, client_whatsapp,
    price, deposit_paid: deposit_paid || false,
    design_image_url: design_image_url || null,
  }).select().single();

  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});

export default router;
