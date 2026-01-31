import { products } from "../../data/products";

import ProductCard from "../../components/ProductCard";
import styles from "../../styles/products.module.css";

export default function ProductsPage() {
  return (
    <div className={styles.productsContainer}>
      <h1>Products</h1>

      <div className={styles.productsGrid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
