// React
import { HashRouter, Route, Routes } from "react-router";
// Layout
import DefaultLayout from "@/Layout/DefaultLayout";
// Page
import Home from "@/page/Home";
import Loading from "../Loading";
import ProductList from "@/page/ProductList";
import ProductDetail from "@/page/ProductDetail";

function AppRouter() {
  return (
    <HashRouter>
      <Loading />
      <Routes>
        <Route path="/" element={<DefaultLayout />}>
          <Route index element={<Home />}></Route>
        </Route>
        <Route path="/products" element={<ProductList />}></Route>
        <Route path="/products/:slug" element={<ProductDetail />} />
      </Routes>
    </HashRouter>
  );
}
export default AppRouter;
