import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:4001";

function EditProductForm() {
  const navigate = useNavigate();
  // Requirement #4: อ่าน productId จาก URL เช่น /product/edit/1 จะได้ "1"
  const { productId } = useParams();

  // State ของช่องในฟอร์ม เริ่มว่างก่อน
  // ค่าจริงจะถูกใส่ทีหลัง หลังจากได้ข้อมูลจาก Server
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getProduct = async () => {
      try {
        setIsError(false);
        setIsLoading(true);
        // ใช้ productId จาก URL ไปขอสินค้าชิ้นนี้จาก Server
        const result = await axios.get(`${API_URL}/products/${productId}`);
        const product = result.data.data;
        // ได้ข้อมูลแล้ว เก็บลง State ของ input แต่ละช่อง ฟอร์มจะแสดงค่าเดิมให้แก้ไข
        setName(product.name);
        setImage(product.image);
        setPrice(product.price);
        setDescription(product.description);
      } catch (error) {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    getProduct();
  }, [productId]);

  const handleSubmit = async (event) => {
    // กันไม่ให้หน้าเว็บรีเฟรชตอนกด Update
    event.preventDefault();
    try {
      setIsError(false);
      // ส่งข้อมูลที่แก้แล้วไปทับของเดิมบน Server
      await axios.put(`${API_URL}/products/${productId}`, {
        name,
        price: Number(price),
        image,
        description,
      });
      // Requirement #4: สำเร็จแล้วกลับ Home เพื่อเห็นข้อมูลที่แก้แล้ว
      navigate("/");
    } catch (error) {
      setIsError(true);
    }
  };

  if (isLoading) {
    return <h2>Loading ....</h2>;
  }

  if (isError && !name) {
    return <h2>Request failed</h2>;
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h1>Edit Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            value={image}
            onChange={(event) => setImage(event.target.value)}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={4}
            cols={30}
          />
        </label>
      </div>
      {isError ? <p>Request failed</p> : null}
      <div className="form-actions">
        <button type="submit">Update</button>
      </div>
    </form>
  );
}

export default EditProductForm;
