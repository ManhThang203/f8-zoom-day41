// React
import { createRoot } from "react-dom/client";
import { Provider as ProviderRedux } from "react-redux";
// Store
import store from "./store/store.js";
import App from "./App.jsx";
createRoot(document.getElementById("root")).render(
  <ProviderRedux store={store}>
    <App />
  </ProviderRedux>
);
