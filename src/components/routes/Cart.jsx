import { useDispatch, useSelector } from "react-redux";
import { clearCart, removeItem } from "../redux/slices/cartSlice";

const Cart = () => {
 
	const cartItems = useSelector((store) => store.cart.items)
	const dispatch = useDispatch()

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="p-6 max-w-lg mx-auto bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-6">Your Food Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty. Add some delicious food!</p>
      ) : (
        <>
          <ul>
            {cartItems.map(({ id, name, price, quantity, imageId }) => (
              <li
                key={id}
                className="flex mb-4 items-center border-b pb-4"
              >
                {imageId && (
                  <img
                    src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/${imageId}`}
                    alt={name}
                    className="w-20 h-20 rounded object-cover mr-4"
                  />
                )}
                <div className="flex-grow">
                  <p className="font-semibold">{name}</p>
                  <p className="text-gray-600">
                    ${price.toFixed(2)} * {quantity ? quantity : 1}
                  </p>
                </div>
                <button
                  onClick={() => dispatch(removeItem())}
                  className="text-red-600 hover:text-red-800 ml-4"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <div className="flex justify-between items-center mt-6 font-bold text-lg">
            <span>Total: ${totalPrice.toFixed(2)}</span>
            <button
              onClick={() => dispatch(clearCart())}
              className="bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700"
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
