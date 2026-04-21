const product1 = {
  name: "Indomie Noodles",
  category: "Food",
  price: 500,
  quantity: 8,
  minStockLevel: 10,
  discountRate: 0.15
};

console.log(`Product: ${product1.name} (${product1.category})`);
console.log(`Price: ${product1.price} RWF | Quantity: ${product1.quantity} units`);
const totalValue1 = product1.price * product1.quantity;
const discount1 = product1.price * product1.discountRate;
const discountedPrice1 = product1.price - discount1;

console.log(`Total stock value: ${totalValue1} RWF`);
console.log(`Discount per unit: ${discount1} RWF`);
console.log(`Discounted price: ${discountedPrice1} RWF`);
if (product1.quantity === 0) {
  console.log(`${product1.name}: OUT OF STOCK — Reorder immediately.`);
} else if (product1.quantity < product1.minStockLevel) {
  console.log(`${product1.name}: LOW STOCK — ${product1.quantity} units remaining.`);
} else if (product1.quantity <= 50) {
  console.log(`${product1.name}: Healthy stock — ${product1.quantity} units.`);
} else {
  console.log(`${product1.name}: Well stocked — ${product1.quantity} units.`);
}
const product2 = {
  name: "Inyange Juice",
  category: "Drink",
  price: 1400,
  quantity: 30,
  minStockLevel: 10,
  discountRate: 0.10
};

// comparison
console.log("── PRICE COMPARISON ──");

if (product1.price < product2.price) {
  console.log(`Budget pick: ${product1.name}`);
  console.log(`${product1.name} is ${product2.price - product1.price} RWF cheaper than ${product2.name}`);
} else if (product2.price < product1.price) {
  console.log(`Budget pick: ${product2.name}`);
} else {
  console.log("Both products are the same price.");
}
// Alert 1
if (product1.quantity === 0 || product2.quantity === 0) {
  console.log("ALERT: One product is out of stock!");
}

// Alert 2
if (product1.quantity < product1.minStockLevel && product2.quantity < product2.minStockLevel) {
  console.log("ALERT: Both products need restocking!");
}

// Alert 3
if ((product1.price > 1500 && product1.quantity < product1.minStockLevel) ||
    (product2.price > 1500 && product2.quantity < product2.minStockLevel)) {
  console.log("ALERT: Premium product low stock!");
}

// Alert 4
if (
  product1.quantity > 0 &&
  product2.quantity > 0 &&
  product1.quantity >= product1.minStockLevel &&
  product2.quantity >= product2.minStockLevel
) {
  console.log("Inventory status: all products OK.");
}
console.log("=== KIGALI SHOP INVENTORY REPORT ===");

const totalProducts = 2;
const totalInventoryValue = totalValue1 + (product2.price * product2.quantity);

let mostExpensive;
if (product1.price > product2.price) {
  mostExpensive = `${product1.name} (${product1.price} RWF)`;
} else {
  mostExpensive = `${product2.name} (${product2.price} RWF)`;
}

let lowStockCount = 0;
if (product1.quantity < product1.minStockLevel) lowStockCount++;
if (product2.quantity < product2.minStockLevel) lowStockCount++;

console.log(`Total products: ${totalProducts}`);
console.log(`Total inventory value: ${totalInventoryValue} RWF`);
console.log(`Most expensive item: ${mostExpensive}`);
console.log(`Products needing restock: ${lowStockCount}`);

console.log("────────────────────────────");

console.log("Insight: Restock low products to avoid losses.");

console.log("=================================");