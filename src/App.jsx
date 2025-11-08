import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../src/screens/home/Home";
import Cart from "./screens/cart/Cart";
import MakeOrder from "./screens/makeOrder/MakeOrder";
import SingleProduct from "./screens/singleProduct/SingleProduct";
import CustomerDetails from "./screens/customerDetails/CustomerDetails";

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/make-order/:item_id" element={<MakeOrder />} />
          <Route path="/customer-details" element={<CustomerDetails/>} />
          <Route
            path="/single-product/:product_id"
            element={<SingleProduct />}
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
