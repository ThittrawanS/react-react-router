import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/HomePage";
import ViewProductPage from "./pages/ViewProductPage";
import CreateProductPage from "./pages/CreateProductPage";
import EditProductPage from "./pages/EditProductPage";

function App() {
  return (
    <div className="App">
      {/* BrowserRouter เปิดระบบอ่าน URL ให้ทั้งแอป
          แล้ว Routes จะเลือก component ที่ตรงกับ path ปัจจุบันมาแสดง */}
      <BrowserRouter>
        <Routes>
          {/* Home Page: http://localhost:5173/ */}
          <Route path="/" element={<HomePage />} />
          {/* View: /product/view/1  → productId คือ "1" */}
          <Route path="/product/view/:productId" element={<ViewProductPage />} />
          {/* Create: /product/create */}
          <Route path="/product/create" element={<CreateProductPage />} />
          {/* Edit: /product/edit/1  → productId คือ "1" */}
          <Route path="/product/edit/:productId" element={<EditProductPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
