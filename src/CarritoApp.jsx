import { NavBar } from "./components/NavBar.jsx";
import { Router } from "./routes/router.jsx";

export const CarritoApp = () => {
  return (
    <>
      <NavBar></NavBar>
      <div className="container">
        <Router></Router>
      </div>
    </>
  );
};
