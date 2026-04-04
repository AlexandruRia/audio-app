"use client";

export default function PaymentButton() {
  const handleCheckout = async () => {
      await fetch("/api/log-click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({  }),
    });

    const res = await fetch("/api/checkout", {
      method: "POST",
    });

    const data = await res.json();

    window.location.href = data.url;
  };

  return <button className="hero-gradient text-on-primary-fixed px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-primary-container/20 transition-transform hover:scale-[1.02]"
   onClick={handleCheckout}>Buy Now
   </button>;
}