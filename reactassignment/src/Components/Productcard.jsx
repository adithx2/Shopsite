const Productcard = ({ product }) => {

  const handleAddToCart = () => {

    console.log(product.name + "Add ot cart" )

    }

     const handleBuy = () => {

    console.log( "Thank you for buying" )

    }
      return (
    <div>

      <div className="product-card">
        <img src={product.image} alt={product.name} />
        <h1>{product.name}</h1>
        <p className="text-green-800">$ {product.price}</p>
        <p className="text-blue-800">{product.category}</p>
        <p> Rating :{product.rating}</p>

        <div className="flex gap-2 p-2 justify-center">
        <button onClick={handleAddToCart} className="btn p-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition">Add to cart</button>
        <button onClick={handleBuy} className="btn p-2  bg-green-800 text-white font-semibold rounded-lg hover:bg-green-700 transition ">Buy Now</button>
        </div>
      </div>

    </div>
  );
};

export default Productcard;