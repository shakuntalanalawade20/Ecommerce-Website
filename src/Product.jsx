import React, { useContext, useEffect, useState } from 'react'
import './product.css'
import Loading from './component/Loading'
import { Link, useNavigate } from 'react-router-dom'
import { CartContext } from './Context/CartContext'

function Product() {

  const [products, setProducts] = useState([])
  const [url, setUrl] = useState("https://dummyjson.com/products")
  const [isLoading, setLoading] = useState(true)

  const { carts, setcarts } = useContext(CartContext)
  const navigate = useNavigate()

  // Fetch Data
  async function fetchData() {
    try {
      setLoading(true)
      const data = await fetch(url)
      const res = await data.json()

      setProducts(res.products)
      setLoading(false)
    } catch (error) {
      console.log(error)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [url])

  // Add to Cart
  function addToCart(product) {
    if (localStorage.getItem("isLoggedin") === "true") {

      // Prevent duplicate items (optional)
      const exists = carts.find(item => item.id === product.id)

      if (!exists) {
        setcarts([...carts, product])
      } else {
        alert("Item already in cart")
      }

    } else {
      navigate("/login")
    }
  }

  return (
    <div className="container">

      <h1>Products</h1>

      {/* Filter Buttons */}
      <div className="filters">
        <button onClick={() => setUrl("https://dummyjson.com/products")}>All</button>
        <button onClick={() => setUrl("https://dummyjson.com/products/category/beauty")}>Beauty</button>
        <button onClick={() => setUrl("https://dummyjson.com/products/category/furniture")}>Furniture</button>
        <button onClick={() => setUrl("https://dummyjson.com/products/category/fragrances")}>Fragrances</button>
      </div>

      {/* Loading */}
      {isLoading ? <Loading /> : (

        <div className="grid">
          {
            products.map((product) => (
              <div key={product.id} className='card'>
                <img src={product.thumbnail} alt={product.title} />
                <h3>{product.title}</h3>
                <p>{product.brand}</p>
                <p>${product.price}</p>

                <Link to={`/details/${product.id}`}>Read More</Link>

                <button onClick={() => addToCart(product)}>
                  ADD To Cart
                </button>
              </div>
            ))
          }
        </div>

      )}

    </div>
  )
}

export default Product