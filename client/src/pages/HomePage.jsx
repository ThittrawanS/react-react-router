import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

// Server ของโจทย์รันที่พอร์ต 4001
const API_URL = "http://localhost:4001";

function HomePage() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [isError, setIsError] = useState(null);
  const [isLoading, setIsLoading] = useState(null);

  const getProducts = async () => {
    try {
      setIsError(false);
      setIsLoading(true);
      // GET /products คืนสินค้าทั้งหมดในรูปแบบ { data: [...] }
      const results = await axios(`${API_URL}/products`);
      setProducts(results.data.data);
      setIsLoading(false);
    } catch (error) {
      setIsError(true);
      setIsLoading(false);
    }
  };

  // ดึงสินค้าครั้งแรกตอนหน้านี้ถูกเปิด
  useEffect(() => {
    getProducts();
  }, []);

  // Requirement #3: กด x แล้วลบบน Server จากนั้นอัปเดต State
  // ให้รายการบนหน้าเว็บตรงกับข้อมูลที่ยังเหลืออยู่บน Server
  const deleteProduct = async (productId) => {
    try {
      await axios.delete(`${API_URL}/products/${productId}`);
      const results = await axios.get(`${API_URL}/products`);
      setProducts(results.data.data);
    } catch (error) {
      setIsError(true);
    }
  };

  return (
    <div>
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
        {/* Requirement #1: ปุ่มนี้พาไปหน้าฟอร์มสร้างสินค้า */}
        <button onClick={() => navigate("/product/create")}>Create Product</button>
      </div>
      <div className="product-list">
        {products.map((product) => {
          return (
            <div className="product" key={product.id}>
              <div className="product-preview">
                <img
                  src={product.image}
                  alt={product.name}
                  width="250"
                  height="250"
                />
              </div>
              <div className="product-detail">
                <h1>Product name: {product.name} </h1>
                <h2>Product price: {product.price}</h2>
                <p>Product description: {product.description} </p>
                <div className="product-actions">
                  {/* Requirement #2: พาไปหน้ารายละเอียดของสินค้าชิ้นนี้
                      product.id ถูกใส่ใน URL เป็น :productId */}
                  <button
                    className="view-button"
                    onClick={() => navigate(`/product/view/${product.id}`)}
                  >
                    View
                  </button>
                  {/* Requirement #4: พาไปหน้าแก้ไขของสินค้าชิ้นนี้
                      product.id ถูกใส่ใน URL เป็น :productId */}
                  <button
                    className="edit-button"
                    onClick={() => navigate(`/product/edit/${product.id}`)}
                  >
                    Edit
                  </button>
                </div>
              </div>

              <button
                className="delete-button"
                onClick={() => deleteProduct(product.id)}
              >
                x
              </button>
            </div>
          );
        })}
      </div>
      {isError ? <h1>Request failed</h1> : null}
      {isLoading ? <h1>Loading ....</h1> : null}
    </div>
  );
}

export default HomePage;
