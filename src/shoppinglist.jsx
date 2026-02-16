import React from "react";

const ShoppingList = () => {
  const products = [
    {
      name: "iPhone 15",
      price: "60000",
      imageUrl: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-15-pro-max-finish-select-202309-6-7inch-natural?wid=512&hei=512"
    },
    {
      name: "MacBook Air M2",
      price: "120000",
      imageUrl: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/macbook-air-13-midnight-select-202206?wid=512&hei=512"
    },
    {
      name: "iPad Pro",
      price: "90000",
      imageUrl: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/ipad-pro-13-select-wifi-silver-202210?wid=512&hei=512"
    },
    {
      name: "Apple Watch Series 9",
      price: "45000",
      imageUrl: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/watch-s9-41mm-midnight-aluminum-midnight-sport-band-select-202309?wid=512&hei=512"
    },
    {
      name: "AirPods Pro",
      price: "25000",
      imageUrl: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MQD83?wid=512&hei=512"
    }
  ];

  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
      {products.map((product, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            width: "220px",
            textAlign: "center",
            borderRadius: "10px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
          }}
        >
          <img
            src={product.imageUrl}
            alt={product.name}
            style={{ width: "100%", height: "150px", objectFit: "cover" }}
          />
          <h3>{product.name}</h3>
          <p>₹{product.price}</p>
        </div>
      ))}
    </div>
  );
};

export default ShoppingList;
