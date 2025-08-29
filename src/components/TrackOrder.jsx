import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const TrackOrder = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("COD");

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const foundOrder = storedOrders.find((o) => String(o.id) === id);
    setOrder(foundOrder);
  }, [id]);

  if (!order) {
    return (
      <div className="max-w-3xl mx-auto p-6 mt-20">
        <h2 className="text-xl font-bold mb-4">Track Order</h2>
        <p>Order not found.</p>
      </div>
    );
  }

  // Convert order date → actual Date
  const orderDate = new Date(order.date);
  const deliveryDate = new Date(orderDate);
  deliveryDate.setDate(orderDate.getDate() + 3);

  const formattedDeliveryDate = deliveryDate.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  // Steps
  const steps = [
    { label: `Order Confirmed, ${order.date}`, status: "done" },
    { label: "Shipped", status: "done" },
    { label: "Out for Delivery", status: "pending" },
    { label: `Delivery by ${formattedDeliveryDate}, 11 PM`, status: "pending" },
  ];

  return (
    <div className="max-w-3xl mx-auto p-6 mt-20 font-roboto">
      {/* Order Header */}
      <h2 className="text-2xl font-bold mb-2">Order ID : {order.id}</h2>
      <p className="text-gray-600">Seller : Supplyhive</p>
      <p className="font-semibold">Rs. {order.total}</p>

      {/* Steps */}
      <div className="mt-6 ml-2 relative border-l-2 border-green-500">
        {steps.map((step, idx) => (
          <div key={idx} className="flex items-start mb-6 ml-[-11px]">
            <span
              className={`w-5 h-5 flex items-center justify-center rounded-full border-2 ${
                step.status === "done"
                  ? "bg-green-500 border-green-500 text-white"
                  : "border-gray-400 bg-white"
              }`}
            >
              {step.status === "done" ? "✔" : ""}
            </span>
            <p
              className={`ml-3 ${
                step.status === "done" ? "text-black" : "text-gray-600"
              }`}
            >
              {step.label}
            </p>
          </div>
        ))}
      </div>

      {/* Order Details Box */}
      <div className="bg-white shadow-md rounded-lg p-6 mt-8">
        <h3 className="text-xl font-bold mb-4">Your Order</h3>
        <div className="flex justify-between font-semibold border-b pb-2 mb-2">
          <p>Products</p>
          <p>Subtotal</p>
        </div>

        {order.items.map((item) => (
          <div key={item.id} className="flex justify-between py-2">
            <p className="font-medium">
              {item.name} x {item.qty}
            </p>
            <p>Rs.{item.price * item.qty}</p>
          </div>
        ))}

        <div className="flex justify-between items-center bg-blue-500 text-white font-bold px-4 py-3 rounded-lg mt-4">
          <p>Total</p>
          <p>Rs.{order.total}</p>
        </div>
      </div>

      {/* Payment Option */}
      <div className="bg-white shadow-md rounded-lg p-6 mt-8">
        <h3 className="text-xl font-bold mb-4">Select Payment Method</h3>
        <div className="space-y-3">
          {["Cash on Delivery", "UPI", "Credit/Debit Card", "Net Banking"].map(
            (method) => (
              <label
                key={method}
                className="flex items-center gap-3 cursor-pointer"
              >
                <input
                  type="radio"
                  name="payment"
                  value={method}
                  checked={paymentMethod === method}
                  onChange={() => setPaymentMethod(method)}
                  className="hidden"
                />
                <span
                  className={`w-5 h-5 flex items-center justify-center rounded-full border-2 ${
                    paymentMethod === method
                      ? "border-green-500 bg-green-500 text-white"
                      : "border-gray-400 bg-white"
                  }`}
                >
                  {paymentMethod === method ? "✔" : ""}
                </span>
                <span className="font-medium">{method}</span>
              </label>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default TrackOrder;
