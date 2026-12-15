import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:4001";

function EditProductForm({ product }) {
  const navigate = useNavigate();
  // เริ่มต้นด้วยข้อมูลเดิมของสินค้า เพื่อให้ช่องถูกเติมไว้ก่อนแก้ไข
  const [name, setName] = useState(product.name);
  const [image, setImage] = useState(product.image);
  const [price, setPrice] = useState(product.price);
  const [description, setDescription] = useState(product.description);
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      setIsError(false);
      // PUT /products/:id ส่งข้อมูลที่แก้แล้วไปทับของเดิมบน Server
      await axios.put(`${API_URL}/products/${product.id}`, {
        name,
        price: Number(price),
        image,
        description,
      });
      // แก้เสร็จแล้วกลับ Home เพื่อให้เห็นข้อมูลที่อัปเดตแล้ว
      navigate("/");
    } catch (error) {
      setIsError(true);
    }
  };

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
