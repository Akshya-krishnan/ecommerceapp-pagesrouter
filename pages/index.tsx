"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "../styles/home.module.css";
import { products } from "../data/products";

function Banner() {
  const images = [
    "https://static.vecteezy.com/system/resources/thumbnails/004/707/493/small/online-shopping-on-phone-buy-sell-business-digital-web-banner-application-money-advertising-payment-ecommerce-illustration-search-vector.jpg",
    "https://rukminim1.flixcart.com/fk-p-flap/3240/540/image/bac6e385f3bd157c.jpeg?q=60",
    "https://rukminim1.flixcart.com/fk-p-flap/3240/540/image/5ab0f654d9161154.jpg?q=60",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.banner}>
      <img
        src={images[current]}
        alt="Banner"
        className={styles.bannerImage}
      />

      <div className={styles.bannerOverlay}>
        <h1 className={styles.bannerTitle}>Welcome to Our Store</h1>
        <p className={styles.bannerDesc}>
          Best deals • Best prices • Fast delivery
        </p>
      </div>
    </section>
  );
}

function Offers() {
  const offers = [
    {
      id: 1,
      title: "50% OFF on Electronics",
      description: "Latest gadgets at half price!",
    },
    {
      id: 2,
      title: "Buy 1 Get 1 Free",
      description: "Special offer on fashion wear",
    },
    {
      id: 3,
      title: "Mega Discount on Mobiles",
      description: "Smartphones at best prices",
    },
  ];

  return (
    <section className={styles.offers}>
      <h2 className={styles.offersTitle}>Latest Offers</h2>

      <div className={styles.offersGrid}>
        {offers.map((offer) => (
          <div key={offer.id} className={styles.offerCard}>
            <h3>{offer.title}</h3>
            <p>{offer.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeaturedProducts() {
  return (
    <section className={styles.featured}>
      <h2 className={styles.featuredTitle}>Featured Products</h2>

      <div className={styles.productsGrid}>
        {products.slice(0, 4).map((product) => (
          <div key={product.id} className={styles.productCard}>
            <img
              src={product.image}
              alt={product.title}
              className={styles.productImage}
            />

            <h3 className={styles.productTitle}>{product.title}</h3>
            <p className={styles.price}>₹ {product.price}</p>

            <Link
              href={`/products/${product.id}`}
              className={styles.viewBtn}
            >
              View Details
            </Link>
          </div>
        ))}
      </div>

      <div className={styles.viewAll}>
        <Link href="/products" className={styles.viewAllLink}>
          View All Products →
        </Link>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <Banner />
      <Offers />
      <FeaturedProducts />
    </main>
  );
}
