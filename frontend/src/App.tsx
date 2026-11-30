import "./App.css";
import ProductList from "./features/products/components/ProductList";

const App = () => {
  return (
    <main className="app">
      <header className="app-header">
        <h1>AVÉRO Product Manager</h1>
        <p>Manage your products efficiently.</p>
      </header>

      <ProductList />
    </main>
  );
};

export default App;
