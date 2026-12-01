import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router";
import ProductDetail from "./pages/ProductDetail";
import SideBar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-neutral-950 md:flex">
        <SideBar />
        <div className="min-h-screen flex-1 bg-neutral-50 md:my-2.5 md:ml-56 md:mr-2.5 md:min-h-[calc(100vh-1.25rem)] md:rounded-2xl">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/add" element={<AddProduct />} />
            <Route path="/products/:id/edit" element={<EditProduct />} />
            <Route path="/products/:id" element={<ProductDetail />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
