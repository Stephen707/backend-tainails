import { Router } from "express";

const router = Router();

const services = [
  { id: "acrylique", name: "Pose Acrylique", price: 45, duration: 90, category: "Full Set", popular: true, lengthOptions: [
    { label: "Short", price: 45 }, { label: "Medium", price: 55 }, { label: "Long", price: 65 }, { label: "XL", price: 75 }
  ]},
  { id: "freestyle", name: "Freestyle", price: 55, duration: 105, category: "Full Set", popular: true, lengthOptions: [
    { label: "Short", price: 55 }, { label: "Medium", price: 65 }, { label: "Long", price: 75 }, { label: "XL", price: 85 }
  ]},
  { id: "acrylic-toes", name: "Acrylic Toes", price: 50, duration: 60, category: "Pieds" },
  { id: "vernis-gel-pieds", name: "Vernis Gel (Pieds)", price: 40, duration: 45, category: "Pieds" },
  { id: "remplissage", name: "Remplissage", price: 30, duration: 45, category: "Refill, Removal, Nail repair" },
  { id: "combo-mains-pieds", name: "Combo Mains + Pieds", price: 85, duration: 120, category: "Combos", popular: true },
];

router.get("/", (req, res) => {
  res.json(services);
});

export default router;
