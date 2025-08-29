import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // ✅ receiving cart data from previous page
  const { cartItems = [], subtotal = 0 } = location.state || {};

  const [showSuccess, setShowSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");

  // ✅ Billing details state
  const [billing, setBilling] = useState({
    name: "Aswin Jacob",
    address: "2/170, Chandra nag",
    city: "Coimbatore",
    postalCode: "641 402",
  });

  const handleChange = (e) => {
    setBilling({ ...billing, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = () => {
  const newOrder = {
    id: Date.now(), // unique id
    items: cartItems,
    total: subtotal,
    date: new Date().toLocaleString(),
    status: "Order Placed",   // 🔥 add status
  };

  const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
  existingOrders.push(newOrder);
  localStorage.setItem("orders", JSON.stringify(existingOrders));

  setShowSuccess(true);

  setTimeout(() => {
    setShowSuccess(false);
    //navigate("/my-order");
  }, 2000);
};

  return (
    <div className="max-w-5xl mx-auto p-6 mt-20 font-roboto relative">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Billing Details */}
        <div className="border rounded-2xl p-6 shadow-md">
          <h2 className="text-2xl font-bold mb-4">Billing Details</h2>

          <label className="block mb-3">
            Name
            <input
              type="text"
              name="name"
              value={billing.name}
              onChange={handleChange}
              className="w-full mt-1 p-2 rounded-md bg-blue-100"
            />
          </label>

          <label className="block mb-3">
            Street Address
            <input
              type="text"
              name="address"
              value={billing.address}
              onChange={handleChange}
              className="w-full mt-1 p-2 rounded-md bg-blue-100"
            />
          </label>

          <label className="block mb-3">
            Town/City
            <input
              type="text"
              name="city"
              value={billing.city}
              onChange={handleChange}
              className="w-full mt-1 p-2 rounded-md bg-blue-100"
            />
          </label>

          <label className="block mb-3">
            Postal Code
            <input
              type="text"
              name="postalCode"
              value={billing.postalCode}
              onChange={handleChange}
              className="w-full mt-1 p-2 rounded-md bg-blue-100"
            />
          </label>
        </div>

        {/* Order Summary */}
        <div className="space-y-4">
          <div className="border rounded-2xl p-6 shadow-md">
            <h2 className="text-xl font-bold mb-3">Your Order</h2>
            <div className="flex justify-between font-semibold border-b pb-2 mb-2">
              <p>Products</p>
              <p>Subtotal</p>
            </div>
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between py-2 text-gray-700"
                >
                  <p>
                    {item.name} x {item.qty}
                  </p>
                  <p>Rs.{item.price * item.qty}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-500 italic">No items in cart</p>
            )}

            <div className="flex justify-between bg-blue-300 font-bold px-3 py-2 rounded-md mt-3">
              <p>Total</p>
              <p>Rs.{subtotal}</p>
            </div>
          </div>

          {/* Payment Options */}
          <div className="border rounded-2xl p-6 shadow-md">
            <label className="flex items-center gap-2 mb-2">
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === "Cash on Delivery"}
                onChange={() => setPaymentMethod("Cash on Delivery")}
              />
              Cash on Delivery
            </label>
            <label className="flex items-center gap-2 mb-2">
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === "UPI"}
                onChange={() => setPaymentMethod("UPI")}
              />
              UPI
            </label>
            <label className="flex items-center gap-2 mb-2">
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === "Debit Card"}
                onChange={() => setPaymentMethod("Debit Card")}
              />
              Debit Card
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === "Credit Card"}
                onChange={() => setPaymentMethod("Credit Card")}
              />
              Credit Card
            </label>
          </div>
        </div>
      </div>

      {/* Place Order Button */}
      <div className="mt-8 p-2 rounded-lg bg-[#097AFA] text-center shadow-md mx-auto w-[40%] md:w-[25%]">
        <button
          onClick={handlePlaceOrder}
          className="text-white font-bold py-3 rounded-lg w-full"
        >
          Place Order
        </button>
      </div>

      {/* Success Popup */}
      {showSuccess && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                        bg-[#097AFA] text-white px-6 py-4 rounded-xl shadow-lg flex flex-col items-center animate-bounce z-50">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mb-2">
            <span className="text-green-600 text-2xl font-bold">✔</span>
          </div>
          <p className="font-semibold">Order Placed Successfully 🎉</p>
        </div>
      )}
    </div>
  );
};

export default Checkout;
