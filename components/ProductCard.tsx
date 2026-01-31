"use client";

import Link from "next/link";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import styles from "../styles/products.module.css";
import toast from "react-hot-toast";

export default function ProductCard({ product }: any) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    toast.success("Added to cart 🛒");
  };

  return (
    <div className={styles["product-card"]}>
      <div className={styles["product-image"]}>
        <img src={product.image} alt={product.title} />
      </div>

      <h3 className={styles["product-title"]}>{product.title}</h3>
      <p className={styles["product-price"]}>₹ {product.price}</p>

      <div className={styles["product-actions"]}>
        <Link href={`/products/${product.id}`}>
          <button className={`${styles.btn} ${styles["btn-view"]}`}>
            View
          </button>
        </Link>

        
      </div>
    </div>
  );
}
