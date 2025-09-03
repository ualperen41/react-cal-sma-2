const Form = () => {
  return (
    <form className="form-container">
      <h2>Yeni Öğre Ekle</h2>

      <div className="form-group">
        <label htmlFor="title">Başlık:</label>
        <input type="text" id="title" />
      </div>
      <div className="form-group">
        <label htmlFor="category">Kategori: </label>
        <select id="category">
          <option value="Varsayılan">Varsayılan</option>
          <option value="günlük">Günlük</option>
          <option value="önemli">Önemli</option>
          <option value="iş">İş</option>
        </select>
      </div>
      <button>Ekle</button>
    </form>
  );
};

export default Form;
