import { useState } from "react";

function ItemForm({ initialValues = {}, submitText, onSubmit }) {
  const [formData, setFormData] = useState({
    name: initialValues.name || "",
    category: initialValues.category || "",
    price: initialValues.price || "",
    description: initialValues.description || "",
    imageUrl: initialValues.imageUrl || "",
    serialNumber: initialValues.serialNumber || "", // new field
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Item Name"
        required
      />
      <input
        type="text"
        name="category"
        value={formData.category}
        onChange={handleChange}
        placeholder="Category"
        required
      />
      <input
        type="text"
        name="serialNumber"
        value={formData.serialNumber}
        onChange={handleChange}
        placeholder="Serial Number"
        required
      />
      <input
        type="number"
        name="price"
        value={formData.price}
        onChange={handleChange}
        placeholder="Price"
        required
      />
      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Description"
        required
      />
      <input
        type="text"
        name="imageUrl"
        value={formData.imageUrl}
        onChange={handleChange}
        placeholder="Image URL"
      />
      <button type="submit" className="btn primary">{submitText}</button>
    </form>
  );
}

export default ItemForm;