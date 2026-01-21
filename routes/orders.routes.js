const express = require("express");
const fs = require("fs");
const router = express.Router();
router.post("/", (req, res) => {
  const { productId, quantity } = req.body;
  const data = JSON.parse(fs.readFileSync("db.json", "utf-8"));
  const product = data.products.find(p => p.id === productId);
  if (!product) return res.status(404).json({ message: "Product not found" });
  if (product.stock === 0 || quantity > product.stock) {
    return res.status(400).json({ message: "Insufficient stock" });
  }
  const totalAmount = product.price * quantity;
  const newOrder = {
    id: Date.now(),
    productId,
    quantity,
    totalAmount,
    status: "placed",
    createdAt: new Date().toISOString().split("T")[0]
  };
  product.stock -= quantity;
  data.orders.push(newOrder);
  fs.writeFileSync("db.json", JSON.stringify(data, null, 2));
  res.status(201).json(newOrder);
});
router.get("/", (req, res) => {
  const data = JSON.parse(fs.readFileSync("db.json", "utf-8"));
  res.json(data.orders);
});
router.delete("/:orderId", (req, res) => {
  const orderId = Number(req.params.orderId);
  const today = new Date().toISOString().split("T")[0];
  const data = JSON.parse(fs.readFileSync("db.json", "utf-8"));
  const order = data.orders.find(o => o.id === orderId);
  if (!order) return res.status(404).json({ message: "Order not found" });
  if (order.status === "cancelled") {
    return res.status(400).json({ message: "Already cancelled" });
  }
  if (order.createdAt !== today) {
    return res.status(400).json({ message: "Cancellation not allowed" });
  }
  order.status = "cancelled";
  const product = data.products.find(p => p.id === order.productId);
  product.stock += order.quantity;
  fs.writeFileSync("db.json", JSON.stringify(data, null, 2));
  res.json({ message: "Order cancelled" });
});
router.patch("/change-status/:orderId", (req, res) => {
  const orderId = Number(req.params.orderId);
  const data = JSON.parse(fs.readFileSync("db.json", "utf-8"));
  const order = data.orders.find(o => o.id === orderId);
  if (!order) return res.status(404).json({ message: "Order not found" });
  if (order.status === "cancelled" || order.status === "delivered") {
    return res.status(400).json({ message: "Status change not allowed" });
  }
  if (order.status === "placed") order.status = "shipped";
  else if (order.status === "shipped") order.status = "delivered";
  fs.writeFileSync("db.json", JSON.stringify(data, null, 2));
  res.json(order);
});
module.exports = router;