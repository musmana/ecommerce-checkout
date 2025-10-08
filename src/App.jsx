import CheckoutForm from './components/CheckoutForm'
import './index.css'

function App() {
  return (
    <div className="container">
      <header className="header">
        <h1>🛒 E-Commerce Checkout</h1>
        <p>Complete your purchase securely</p>
      </header>
      <CheckoutForm />
    </div>
  )
}

export default App