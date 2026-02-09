import { useState } from "react";
import "./App.css";

const products = [
  { id: 1, name: "Mobile", price: 15000 },
  { id: 2, name: "Fridge", price: 10000 },
  { id: 3, name: "AC", price: 30000 }
];

function App() {
  const [cart, setCart] = useState([]);

  const toggleCart = (product) => {
    const isInCart = cart.find((item) => item.id === product.id);

    if (isInCart) {
      setCart(cart.filter((item) => item.id !== product.id));
    } else {
      setCart([...cart, product]);
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container">
      <h1>Product Dashboard</h1>

      <table>
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Price (₹)</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => {
            const isInCart = cart.some(
              (item) => item.id === product.id
            );

            return (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{product.price}</td>
                <td>
                  <button onClick={() => toggleCart(product)}>
                    {isInCart ? "Remove from Cart" : "Add to Cart"}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <h2 className="total">Total: ₹{total}</h2>
    </div>
  );
}

export default App;
