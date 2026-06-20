import { useEffect, useState } from "react";
import api from "../api";

function Orders() {
    const[users, setUsers] = useState([]);
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);

    const [form, setForm] = useState({
        userId: "",
        productId: "",
        quantity: 1,
    });

    const fetchOrders = async () => {
        const res = await api.get("/orders");
        setOrders(res.data);
    };
    const fetchUsers = async () => {
        const res = await api.get("/users");
        setUsers(res.data);
    };
    const fetchProducts = async () => {
        const res = await api.get("/products");
        setProducts(res.data);
    };

    useEffect(() => {
        fetchUsers();
        fetchProducts();
        fetchOrders();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form, [e.target.name]: e.target.value,
        });
    };

    const selectedProduct = products.find(
        (product) => product._id === form.productId,
    );

    const createOrder = async () => {
        if(!form.userId || !form.productId){
            alert("Please select user and product");
            return;
        }
        const totalAmount = selectedProduct.price * Number(form.quantity);
        const payload = {
            userId : form.userId,
            products: [
                {
                    productId: form.productId,
                    quantity: Number(form.quantity),
                    price: selectedProduct.price,
                },
            ],
            totalAmount,
        };
        await api.post("/orders", payload);
        fetchOrders();

        setForm({
            userId: "",
            productId: "",
            quantity: 1,
        });
    };

    const deleteOrder = async (id) => {
        await api.delete(`/orders/${id}`);
        fetchOrders();
    };

    return (
        <div className="panel">
            <h1>Orders</h1>

            <div className="form-inline">
              <select name="userId" value={form.userId} onChange={handleChange}>
                <option value="">Select User</option>
                {users.map((user) => (
                  <option key={user._id} value={user._id}>{user.name}</option>
                ))}
              </select>

              <select name="productId" value={form.productId} onChange={handleChange}>
                <option value="">Select Product</option>
                {products.map((product) => (
                  <option key={product._id} value={product._id}>{product.name}</option>
                ))}
              </select>

              <input type="number" name="quantity" value={form.quantity} onChange={handleChange} min={1} />

              <button className="primary" onClick={createOrder}>Add Order</button>
            </div>

            {selectedProduct && (
                <div className="muted">Price: {selectedProduct.price} • Total: {selectedProduct.price * Number(form.quantity)}</div>
            )}

            <div className="list">
              {orders.map((order) => (
                <div className="card" key={order._id}>
                  <div className="card-body">
                    <div><strong>User:</strong> {order.userId}</div>
                    <div><strong>Items:</strong> {order.products?.map(p => p.productId).join(", ")}</div>
                    <div className="muted">Total: {order.totalAmount}</div>
                  </div>
                  <div className="card-actions">
                    <button className="danger" onClick={() => deleteOrder(order._id)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
        </div>
    )
}

export default Orders;