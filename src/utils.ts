export interface CartItem {
  price: number;
  quantity: number;
}

export interface Product {
  name: string;
  price: number;
}

// 1. Calculate cart subtotal
export function calculateCartSubtotal(items: CartItem[]): number {
  return items.reduce((total, item) => {
    if (item.quantity < 0) {
      throw new Error("Quantity cannot be negative");
    }

    return total + item.price * item.quantity;
  }, 0);
}

// 2. Sort products by price
export function sortProductsByPrice(
  products: Product[],
  order: "asc" | "desc"
): Product[] {
  return [...products].sort((a, b) =>
    order === "asc" ? a.price - b.price : b.price - a.price
  );
}

// 3. Validate email
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailRegex.test(email);
}

// 4. Calculate discounted price
export function calculateDiscountedPrice(
  price: number,
  discountPercentage: number
): number {
  if (price < 0) {
    throw new Error("Price cannot be negative");
  }

  if (discountPercentage < 0 || discountPercentage > 100) {
    throw new Error("Invalid discount percentage");
  }

  return Number(
    (price - (price * discountPercentage) / 100).toFixed(2)
  );
}
