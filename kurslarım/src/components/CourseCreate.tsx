import { useState } from "react";

export const CourseCreate = ({ onAdd }: any) => {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(0);
  const [description, setDescription] = useState("");

  const handleSubmit = (e: any) => {
    e.preventDefault(); // Sayfanın yenilenmesini engeller
    if (!title || !description) return alert("Lütfen alanları doldurun!");

    onAdd({ title, price, description });

    // Formu temizle
    setTitle("");
    setPrice(0);
    setDescription("");
  };

  return (
    <div>
      
      <form className="course-create-form">
        <h2>Kurs Ekle</h2>
        <label htmlFor="title">Kurs Başlığı:</label>
        <input
          className="create-area"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          id="title"
          name="title"
          required
        />

        <label htmlFor="price">Fiyat:</label>
        <input
          className="create-area"
          type="number"
          value={price}
          onChange={(event) => setPrice(Number(event.target.value))}
          id="price"
          name="price"
          required
        />

        <label htmlFor="description">Açıklama:</label>
        <textarea
          className="create-area"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          id="description"
          name="description"
          required
          rows={5}
        ></textarea>

        <button className="create-button" onClick={handleSubmit} type="submit">
          Ekle
        </button>
      </form>
    </div>
  );
};
