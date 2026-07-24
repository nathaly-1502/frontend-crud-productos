import { BrowserRouter, Route, Routes } from "react-router";
import ProductList from "./assets/components/ProductList";
import ProductForm from "./assets/components/ProductForm";
import Header from "./assets/components/Header";

function App() {
  return (
    <BrowserRouter>
      <div className="container mx-auto">
        <Header />
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/nuevo-producto" element={<ProductForm />} />
          <Route path="/editar-producto/:id" element={<ProductForm />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;