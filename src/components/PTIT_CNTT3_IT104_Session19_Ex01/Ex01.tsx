import React from 'react'

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

const initialCart: CartItem[] = [
  { id: 1, name: "Sản phẩm A", price: 100000, quantity: 2 },
  { id: 2, name: "Sản phẩm B", price: 150000, quantity: 1 },
  { id: 3, name: "Sản phẩm C", price: 200000, quantity: 3 },
];

function Ex01() {
  const [cartItems, setCartItems] = React.useState<CartItem[]>(initialCart);
  const totalPrice = React.useMemo(() => {
    console.log("Recalculating total...");
    return cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }, [cartItems]);

  return (
    <div>
      <h2>Giỏ hàng</h2>
      <ul>
        {cartItems.map((item) => (
          <li key={item.id}>
            {item.name} - {item.price.toLocaleString()}đ × {item.quantity}
          </li>
        ))}
      </ul>
      <h3>
        Tổng đơn hàng: <strong>{totalPrice.toLocaleString()}đ</strong>
      </h3>
    </div>
  );
}

export default Ex01
