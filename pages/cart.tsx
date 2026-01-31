"use client";

import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../redux/cartSlice";
import styles from "../styles/cart.module.css";

interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

export default function CartPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: any) => state.cart.items as CartItem[]);

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return <h2 className={styles.empty}>Your cart is empty</h2>;
  }

  return (
    <div className={styles.cartContainer}>
      
      {cartItems.map((item) => (
        <div key={item.id} className={styles.cartItem}>
          <img src={item.image} alt={item.title} className={styles.cartImage} />

          <div className={styles.cartInfo}>
            <h3>{item.title}</h3>
            <p>Price: ₹ {item.price}</p>

            <div className={styles.qtyBox}>
              <button onClick={() => dispatch(decreaseQuantity(item.id))}>−</button>
              <span>{item.quantity}</span>
              <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
            </div>

            <p className={styles.itemTotal}>Item Total: ₹ {item.price * item.quantity}</p>

            <button
              onClick={() => dispatch(removeFromCart(item.id))}
              className={styles.removeBtn}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <div className={styles.totalBox}>
        <h2>Total Amount: ₹ {totalAmount}</h2>
        <button
          className={styles.buyNowBtn}
          onClick={() => alert("Proceeding to Checkout")}
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}
