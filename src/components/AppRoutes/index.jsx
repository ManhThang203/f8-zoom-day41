// React
import { HashRouter, Route, Routes } from "react-router";
// Layout
import DefaultLayout from "@/Layout/DefaultLayout";
// Page
import Home from "@/page/Home";

function AppRouter() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<DefaultLayout />}>
          <Route index element={<Home />}></Route>
        </Route>
      </Routes>
    </HashRouter>
  );
}
export default AppRouter;
