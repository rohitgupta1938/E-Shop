import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../redux/cartSlice";

function Checkout() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "cod",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });

  if (cart.products.length === 0) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center">
        <h2 className="text-2xl font-semibold mb-4">Your cart is empty 🛒</h2>
        <button
          onClick={() => navigate("/")}
          className="bg-blue-600 text-white px-6 py-2 rounded"
        >
          Go Back
        </button>
      </div>
    );
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const placeOrder = () => {
    if (
      !form.name ||
      !form.phone ||
      !form.address ||
      !form.city ||
      !form.pincode
    ) {
      alert("Please fill all required fields");
      return;
    }

    if (form.paymentMethod === "card") {
      if (!form.cardNumber || !form.cvv || !form.expiry) {
        alert("Please fill card details");
        return;
      }
    }

    alert("🎉 Order placed successfully!");
    dispatch(clearCart());
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT SIDE */}
        <div className="lg:col-span-2 space-y-6">

          {/* BILLING DETAILS */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">
              Billing Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input name="name" placeholder="Full Name" onChange={handleChange} className="border p-3 rounded" />
              <input name="email" placeholder="Email" onChange={handleChange} className="border p-3 rounded" />
              <input name="phone" placeholder="Phone" onChange={handleChange} className="border p-3 rounded" />
              <input name="city" placeholder="City" onChange={handleChange} className="border p-3 rounded" />
              <input name="state" placeholder="State" onChange={handleChange} className="border p-3 rounded" />
              <input name="pincode" placeholder="Pincode" onChange={handleChange} className="border p-3 rounded" />
            </div>

            <textarea
              name="address"
              placeholder="Full Address"
              onChange={handleChange}
              className="border p-3 rounded w-full mt-4 h-24"
            />
          </div>

          {/* PAYMENT */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">
              Payment Method
            </h2>

            <label className="flex items-center gap-2 mb-2">
              <input
                type="radio"
                name="paymentMethod"
                value="cod"
                checked={form.paymentMethod === "cod"}
                onChange={handleChange}
              />
              Cash on Delivery
            </label>

            <label className="flex items-center gap-2 mb-4">
              <input
                type="radio"
                name="paymentMethod"
                value="card"
                onChange={handleChange}
              />
              Credit / Debit Card
            </label>

            {form.paymentMethod === "card" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input name="cardName" placeholder="Card Holder Name" onChange={handleChange} className="border p-3 rounded" />
                <input name="cardNumber" placeholder="Card Number" onChange={handleChange} className="border p-3 rounded" />
                <input name="expiry" placeholder="MM/YY" onChange={handleChange} className="border p-3 rounded" />
                <input name="cvv" placeholder="CVV" onChange={handleChange} className="border p-3 rounded" />
              </div>
            )}
          </div>

          {/* ORDER ITEMS */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">
              Order Items
            </h2>

            {cart.products.map((item) => (
              <div key={item.id} className="flex justify-between border-b py-2">
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white rounded-2xl shadow p-6 h-fit">
          <h3 className="text-xl font-semibold mb-4 border-b pb-2">
            Order Summary
          </h3>

          <div className="flex justify-between mb-2">
            <span>Total Items</span>
            <span>{cart.totalQuantity}</span>
          </div>

          <div className="flex justify-between mb-2">
            <span>Subtotal</span>
            <span>${cart.totalPrice.toFixed(2)}</span>
          </div>

          <div className="flex justify-between mb-2">
            <span>Shipping</span>
            <span className="text-green-600">Free</span>
          </div>

          <div className="flex justify-between font-semibold text-lg border-t pt-3 mt-3">
            <span>Total</span>
            <span>${cart.totalPrice.toFixed(2)}</span>
          </div>

          <button
            onClick={placeOrder}
            className="w-full mt-5 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-medium"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
