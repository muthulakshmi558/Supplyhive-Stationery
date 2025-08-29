import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";


const Cart = () => {
  const { cartItems, updateQty, removeFromCart } = useCart();
  const navigate = useNavigate();
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="max-w-5xl mx-auto p-6 font-roboto">
      <h1 className="text-3xl font-bold text-center mb-6 mt-20">My Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-600">Your cart is empty.</p>
      ) : (
        <>
          {/* Cart Table */}
          <div className="border rounded-2xl shadow-md overflow-hidden">
            <div className="grid grid-cols-4 bg-gray-100 font-bold text-lg text-center py-3">
              <p>Product</p>
              <p>Quantity</p>
              <p>Unit Price</p>
              <p>Total Price</p>
            </div>

            {cartItems.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-4 items-center text-center border-t p-4"
              >
                {/* Product */}
                <div className="flex flex-col items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-md mb-2"
                  />
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-gray-600">Rs.{item.price}</p>
                  <p className="text-green-600 text-sm">
                    Buy 10 or more @ Rs.249
                  </p>
                </div>

                {/* Quantity */}
                <div className="flex justify-center items-center gap-2">
                  <button
                    className="border px-2 py-1 bg-gray-100 rounded"
                    onClick={() =>
                      updateQty(item.id, Math.max(1, item.qty - 1))
                    }
                  >
                    -
                  </button>
                  <input
                    type="text"
                    readOnly
                    value={item.qty}
                    className="w-12 text-center border rounded"
                  />
                  <button
                    className="border px-2 py-1 bg-gray-100 rounded"
                    onClick={() => updateQty(item.id, item.qty + 1)}
                  >
                    +
                  </button>
                </div>

                {/* Unit Price */}
                <p className="font-medium">Rs.{item.price}</p>

                {/* Total Price */}
                <div className="flex flex-col items-center">
                  <p className="font-bold">Rs.{item.price * item.qty}</p>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 text-sm mt-1"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="mt-6 text-right space-y-2">
            <p className="text-xl font-semibold">Subtotal &nbsp;&nbsp; Rs.{subtotal}</p>
            <p className="text-2xl font-bold">Total &nbsp;&nbsp; Rs.{subtotal}</p>
            <button
              onClick={() =>
                navigate("/checkout", { state: { cartItems, subtotal } })
              }
              className="mt-3 bg-[#097AFA] text-white px-6 py-3 rounded-lg"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
