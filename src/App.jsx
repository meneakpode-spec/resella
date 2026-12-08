
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { ThemeProvider } from "./context/themecontext";
import MainLayout from "./layout/mainlayout";

import Home from "./pages/Home";
import Marketplace from "./pages/marketplace";
import WantedBoard from "./pages/wantedboard";
import Swap from "./pages/swap";
import Sell from "./pages/sell";
import Cart from "./pages/cart";
import Favourites from "./pages/favourites";
import Account from "./pages/account";
import Login from "./pages/login";
import Register from "./pages/register";
import ProductDetails from "./pages/productdetails";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>

            <Route path="/" element={<Home />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/wanted" element={<WantedBoard />} />
            <Route path="/swap" element={<Swap />} />
            <Route path="/sell" element={<Sell />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/favourites" element={<Favourites />} />
            <Route path="/account" element={<Account />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/product/:id" element={<ProductDetails />} />

          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
