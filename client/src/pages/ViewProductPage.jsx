import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:4001";

function ViewProductPage() {
  // useParams อ่านค่า :productId จาก URL เช่น /product/view/1 ได้ "1"
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getProduct = async () => {
      try {
        setIsError(false);
        setIsLoading(true);
        // ใช้ productId จาก URL ไปขอสินค้าชิ้นเดียวจาก Server
        const result = await axios.get(`${API_URL}/products/${productId}`);
        setProduct(result.data.data);
      } catch (error) {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    getProduct();
  }, [productId]);

  return (
    <div>
      <h1>View Product Page</h1>
      {isLoading ? <h2>Loading ....</h2> : null}
      {isError ? <h2>Request failed</h2> : null}
      {product ? (
        <div className="view-product-container">
          <h2>Name: {product.name}</h2>
          <p>Id: {product.id}</p>
          <p>Price: {product.price}</p>
          <p>{product.description}</p>
        </div>
      ) : null}
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
