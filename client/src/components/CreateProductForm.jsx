import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:4001";

function CreateProductForm() {
  const navigate = useNavigate();
  // Controlled component: ค่าในช่องถูกเก็บใน State และแสดงกลับทาง value
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (event) => {
    // กันไม่ให้เบราว์เซอร์รีเฟรชหน้าตอนกด submit
    event.preventDefault();
    try {
      setIsError(false);
      // POST /products สร้างสินค้าใหม่ ตาม body ที่โจทย์กำหนด
      await axios.post(`${API_URL}/products`, {
        name,
        price: Number(price),
        image,
        description,
      });
      // Requirement #1: สร้างสำเร็จแล้วพากลับ Home
      // Home จะดึงรายการใหม่ ทำให้เห็นสินค้าที่เพิ่งสร้าง
      navigate("/");
    } catch (error) {
      setIsError(true);
    }
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>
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
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default CreateProductForm;
