import { useEffect,useState } from "react";
import api from "../api";

export default function productsPage(){
  const [products,setproducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    quantity:"",
    category: "",
  });

  const fetchproducts = async()=>{
    const res = await api.get("/products");
    setproducts(res.data);
  }

  useEffect(()=>{
    fetchproducts();
  },[]);

  const handlechange = (e)=>{
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };
    const createproduct = async()=>{
      await api.post("/products",form);
      setForm({
        name: "",
        description: "",
        price: "",
        quantity:"",
        category: "",
      });
      fetchproducts();
    };

    const deleteproduct = async(id)=>{
      await api.delete(`/products/${id}`);
      fetchproducts();
    };
    return (
      <div className="panel">
        <h1>Products</h1>

        <div className="form">
          <input 
            type ="text"
            name = "name"
            placeholder="Name"
            value={form.name}
            onChange={handlechange}
          />
          <input 
            type ="text"
            name = "description"
            placeholder="Description"
            value={form.description}
            onChange={handlechange}
          />
          <input 
            type ="text"
            name = "price"
            placeholder="Price"
            value={form.price}
            onChange={handlechange}
          />
          <input 
            type ="text"
            name = "quantity"
            placeholder="Quantity"
            value={form.quantity}
            onChange={handlechange}
          />
          <input 
            type ="text"
            name = "category"
            placeholder="Category"
            value={form.category}
            onChange={handlechange}
          />

          <button className="primary" onClick={createproduct}>Add Product</button>
        </div>

        <div className="list">
          {products.map((product)=>(
            <div className="card" key={product._id}>
              <div className="card-body">
                <strong>{product.name}</strong>
                <div className="muted">{product.description}</div>
                <div className="muted">Price: {product.price} • Qty: {product.quantity}</div>
                <div className="muted">Category: {product.category}</div>
              </div>
              <div className="card-actions">
                <button className="danger" onClick={()=>deleteproduct(product._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
}