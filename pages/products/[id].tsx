"use client";

import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/cartSlice";
import toast from "react-hot-toast";
import { products } from "../../data/products";
import styles from "../../styles/view.module.css";
import Link from "next/link";

export default function ProductDetails() {
  const router = useRouter();
  const { id } = router.query;
  const dispatch = useDispatch();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) return <h2 className={styles.container}>Invalid product</h2>;

  return (
    <div className={styles.container}>
      <Link href="/products" className={styles.backLink}>
        ← Back to Products
      </Link>

      <div className={styles.productWrapper}>
        <img src={product.image} alt={product.title} className={styles.productImage} />

        <div className={styles.productInfo}>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <h2>₹ {product.price}</h2>

          <button
            className={styles.addToCartBtn}
            onClick={() => {
              dispatch(addToCart({ ...product, quantity: 1 }));
              toast.success("Item added to cart 🛒");
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
