import { Link } from 'react-router-dom'
import { useCart } from '../data/CartContext.jsx'

export default function Cart() {
  const { cart, removeFromCart } = useCart()
  const total = cart.reduce((acc, item) => acc + Number(item.price) * item.qty, 0)

  return (
    <div className="container py-5">
      <h1 className="h2 pb-4">Carrito de compras</h1>

      {cart.length === 0 ? (
        <div>
          <p>No tienes productos guardados en el carrito.</p>
          <Link to="/shop" className="btn btn-success">Ir a la tienda</Link>
        </div>
      ) : (
        <>
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id}>
                  <td>
                    <img src={item.image} alt={item.name} width="50" className="mr-3" />
                    {item.name}
                  </td>
                  <td>${Number(item.price).toFixed(3)}</td>
                  <td>{item.qty}</td>
                  <td>${(Number(item.price) * item.qty).toFixed(3)}</td>
                  <td>
                    <Link
                      to={`/shop/${item.id}`}
                      className="btn btn-sm btn-success me-2"
                    >
                      Comprar
                    </Link>
                    <button
                      type="button"
                      className="btn btn-sm btn-danger"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Quitar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <h4 className="text-right">Total: ${total.toFixed(3)}</h4>
        </>
      )}
    </div>
  )
}