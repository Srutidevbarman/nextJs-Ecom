import React from "react";

const page = async ({ params }) => {
  let { id } = await params;
  return (
    <div className="text-xl font-bold text-white">this is product no- {id}</div>
  );
};

export default page;
