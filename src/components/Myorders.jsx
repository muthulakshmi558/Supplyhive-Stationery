import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(storedOrders);
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-6 mt-20 font-roboto">
      <h2 className="text-2xl font-bold mb-6">My Orders</h2>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => (
          <div
            key={order.id}
            className="border rounded-xl p-6 mb-6 shadow-md bg-white"
          >
            {/* Order Header */}
            <div className="flex justify-between items-center mb-4">
              <p className="font-semibold">Order ID: #{order.id}</p>
              <p className="text-gray-500">{order.date}</p>
            </div>

            {/* Table Header */}
            <div className="grid grid-cols-4 gap-4 font-semibold border-b pb-2 mb-4">
              <p>Product</p>
              <p>Quantity</p>
              <p>Unit Price</p>
              <p>Total Price</p>
            </div>

            {/* Order Items */}
            {order.items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-4 gap-4 items-center border-b py-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg border"
                  />
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-600 font-semibold">
                      Rs.{item.price}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      Delivery expected by May 1
                    </p>
                    <p className="text-yellow-500 text-sm mt-1 cursor-pointer">
                      ⭐ Rate and Review the Product
                    </p>
                  </div>
                </div>

                <p className="flex items-center">{item.qty}</p>
                <p className="flex items-center">Rs.{item.price}</p>
                <p className="flex items-center font-semibold">
                  Rs.{item.price * item.qty}
                </p>
              </div>
            ))}

            {/* Order Total */}
            <div className="flex justify-between items-center mt-4">
              <p className="font-bold text-lg">Total: Rs.{order.total}</p>

              {/* ✅ Track Order button inside map */}
              <Link
                to={`/track-order/${order.id}`}
                className="text-blue-600 underline"
              >
                Track Order
              </Link>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default MyOrders;
