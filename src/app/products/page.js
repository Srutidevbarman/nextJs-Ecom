"use client";
import Card from "@/components/Card";
import ProtectedRoute from "@/components/protectedRoute";
import axios from "axios";
import React, { useEffect, useState } from "react";

const page = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    const productData = await axios.get("https://fakestoreapi.com/products");
    setProducts(productData.data);
  };
  useEffect(() => {
    fetchProducts();
  }, []);

  console.log(products);
  return (
    <ProtectedRoute>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 p-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <Card key={product.id} product={product} />
        ))}
      </div>
    </ProtectedRoute>
  );
};

export default page;
