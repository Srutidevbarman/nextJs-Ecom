"use client";
import { api } from "@/lib/api";
import React, { createContext, useContext, useEffect, useState } from "react";
const Auth = createContext();
export const AuthContext = ({ children }) => {
  const { user, setUser } = useState(null);
  const { loading, setloading } = useState(true);
  let hydrateUser = async () => {
    try {
      let res = await api.post("/api/auth/me");
      console.log(res);
      setUser(res.data.user);
    } catch (err) {
      console.log(err);
    } finally {
      setloading(false);
    }
  };
  useEffect(() => {
    hydrateUser();
  }, [user]);

  return (
    <Auth.Provider value={{ user, setUser, loading }}>{children}</Auth.Provider>
  );
};

export let useAuth = () => {
  return useContext(Auth);
};
