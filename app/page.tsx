"use client";
import { useState } from "react";
import { useFlutterwave, closePaymentModal } from "flutterwave-react-v3";

export default function Home() {
  const [cart, setCart] = useState<any[]>([]);

  const products = [
    {
      id: 1,
      name: "Nike Air",
      price: 25000,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    },
    {
      id: 2,
      name: "Sac Premium",
      price: 18000,
      image:
        "https://images.unsplash.com/photo-1548036328-c9fa89d128fa",
    },
    {
      id: 3,
      name: "Montre Luxe",
      price: 35000,
      image:
        "https://images.unsplash.com/photo-1523170335258-f5ed11844a49",
    },
  ];

  const addToCart = (product: any) => {
    setCart([...cart, product]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);
const config = {
  public_key: "FLWPUBK_TEST-xxxxxxxxxxxxx-X",
  tx_ref: Date.now().toString(),
  amount: total,
  currency: "XAF",
  payment_options: "card,mobilemoney",
  customer: {
    email: "client@gmail.com",
    phonenumber: "0700000000",
    name: "Client",
  },
  customizations: {
    title: "Mon Shop",
    description: "Paiement des articles",
    logo: "https://flutterwave.com/images/logo-colored.svg",
  },
};

const handleFlutterPayment = useFlutterwave(config);

  return (
    <div
      style={{
        background: "#f3f4f6",
        minHeight: "100vh",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
          fontSize: "40px",
        }}
      >
        Mon Shop 🔥
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              background: "white",
              borderRadius: "15px",
              padding: "15px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={p.image}
              alt={p.name}
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />

            <h2>{p.name}</h2>

            <p
              style={{
                fontWeight: "bold",
                color: "green",
              }}
            >
              {p.price} FCFA
            </p>

            <button
              onClick={() => addToCart(p)}
              style={{
                background: "black",
                color: "white",
                padding: "10px",
                border: "none",
                borderRadius: "8px",
                width: "100%",
                cursor: "pointer",
              }}
            >
              Ajouter au panier
            </button>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: "40px",
          background: "white",
          padding: "20px",
          borderRadius: "15px",
        }}
      >
        <h2>🛒 Panier : {cart.length}</h2>
        <h3>Total : {total} FCFA</h3>
<button
  onClick={() => {
    handleFlutterPayment({
      callback: (response) => {
        console.log(response);
        closePaymentModal();
      },
      onClose: () => {},
    });
  }}
  style={{
    background: "green",
    color: "white",
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    marginTop: "10px",
    cursor: "pointer",
  }}
>
  Payer maintenant 💳
</button>
      </div>
    </div>
  );
}