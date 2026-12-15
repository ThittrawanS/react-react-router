import { useNavigate } from "react-router-dom";
import EditProductForm from "../components/EditProductForm";

function EditProductPage() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Edit Product Page</h1>
      {/* ฟอร์มนี้เป็นคนอ่าน productId จาก URL แล้วไปขอข้อมูลสินค้ามาเติมช่อง */}
      <EditProductForm />
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default EditProductPage;
