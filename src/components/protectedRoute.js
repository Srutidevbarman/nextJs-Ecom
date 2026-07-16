"use client";
import { useAuth } from "@/context/authContext";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

const ProtectedRoute = ({ children }) => {
  let { user, loading } = useAuth();
  console.log(user);
  let router = useRouter();
  useEffect(() => {
    if (!user && !loading) {
      router.replace("/login");
    }
  }, [user, router, loading]);

  return children;
};

export default ProtectedRoute;
