import ProtectedRoute from "@/components/protectedRoute";
import React from "react";

const page = () => {
  return (
    <ProtectedRoute>
      <div>This is home</div>
    </ProtectedRoute>
  );
};

export default page;
