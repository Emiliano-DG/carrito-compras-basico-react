import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { CarritoApp } from "./CarritoApp.jsx";
import { BrowserRouter } from "react-router-dom";
import { ProductosProvider } from "./context/ProductosProvider.jsx";
import { CarritoProvider } from "./context/CarritoProvider.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <StrictMode>
      <ProductosProvider>
        <CarritoProvider>
          <CarritoApp />
        </CarritoProvider>
      </ProductosProvider>
    </StrictMode>
  </BrowserRouter>
);
