import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import EditProductForm from "../components/EditProductForm";

const API_URL = "http://localhost:4001";

function EditProductPage() {
  // เลขใน URL /product/edit/:productId บอกว่าจะแก้ไขสินค้าชิ้นไหน
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const getProduct = async () => {
      try {
        const result = await axios.get(`${API_URL}/products/${productId}`);
        // เก็บสินค้าเดิมไว้ ส่งต่อให้ฟอร์มเอาไปเติมในช่อง input
        setProduct(result.data.data);
      } catch (error) {
        setIsError(true);
      }
    };

    getProduct();
  }, [productId]);

  return (
    <div>
      <h1>Edit Product Page</h1>
      {isError ? <h2>Request failed</h2> : null}
      {/* รอข้อมูลมาก่อน ค่อยแสดงฟอร์ม จะได้มีค่าเริ่มต้นใส่ในช่อง */}
      {product ? <EditProductForm product={product} /> : null}
      {!product && !isError ? <h2>Loading ....</h2> : null}
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default EditProductPage;
