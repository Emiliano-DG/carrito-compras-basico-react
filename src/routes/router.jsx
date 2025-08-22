import { Routes, Route, Navigate } from "react-router-dom";
import { ComprasPage } from "../pages/ComprasPage";
import { CarritoPage } from "../pages/CarritoPage";

export const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<ComprasPage></ComprasPage>}></Route>
      <Route path="/carrito" element={<CarritoPage></CarritoPage>}></Route>
      <Route path="/*" element={<Navigate to="/"></Navigate>}></Route>
    </Routes>
  );
};
