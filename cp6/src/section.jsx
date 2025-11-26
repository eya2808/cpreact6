import './section.css'
const products = [
  { title: "Smartphone", price: 699, category: "electronics", quantity: 50 },
  { title: "Laptop", price: 1200, category: "electronics", quantity: 30 },
  { title: "Book", price: 20, category: "books", quantity: 120 },
  { title: "T-Shirt", price: 15, category: "clothing", quantity: 200 },
  { title: "Coffee Maker", price: 80, category: "kitchen", quantity: 40 },
  { title: "Headphones", price: 150, category: "electronics", quantity: 75 },
  { title: "Running Shoes", price: 90, category: "footwear", quantity: 100 },
  { title: "Desk Chair", price: 85, category: "furniture", quantity: 25 },
  { title: "Backpack", price: 40, category: "accessories", quantity: 150 },
  { title: "Watch", price: 200, category: "accessories", quantity: 60 }
];
function Omar() {
  return (
    <div className='list'>
        {products.map((product, index) => (
            <div className='card'>
            <h2>{product.title}</h2>
            <p>Price: ${product.price}</p>
            <p>Category: {product.category}</p>
            <p>Quantity: {product.quantity}</p>
            <button className='btn'>Add to Cart <i className="fa-solid fa-cart-plus"></i></button>
          </div>
        ))}
      </div>
    )
}
export default Omar;