import React from "react";

import Navbar from "./Navbar";
import SearchBar from "./Searchbar";
import Filter from "./Filter";
import { useState } from "react";
import './Product.css'
import Productcard from "./Productcard";

const Product = () => {

  const [category, setCategary] = useState("All");
  const [sort, setSort] = useState("");
  const [search, setSearch] = useState("");

  const Products = [
    {
      id: 1,
      name: "Laptop",
      price: 44.46,
      rating: 4.5,
      category: "Electronics",
      image: "https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/SPX1C-2000x1500-BB-D-00?wid=1200&hei=900&qlt=90&bgc=F2F2F2F2&fmt=jpg",
    },
    {
      id: 2,
      name: "I phone 17 pro max",
      price: 2223.25,
      rating: 4.0,
      category: "Electroics",
      image: "https://www.apple.com/newsroom/images/2025/09/apple-unveils-iphone-17-pro-and-iphone-17-pro-max/article/Apple-iPhone-17-Pro-color-lineup-250909_inline.jpg.large.jpg",
    },
    {
      id: 3,
      name: "Blootooth",
      price: 50.02,
      rating: 3.5,
      category: "Electronics",
      image: "https://m.media-amazon.com/images/I/610ub5kytVL.jpg",
    },

    {
      id: 4,
      name: "boAt Wave Astra",
      price: 24,
      rating: 4.0,
      category: "Watches",
      image: "https://www.boat-lifestyle.com/cdn/shop/files/WaveAstraRPD03copy7_800x.jpg?v=1704356854",
    },

    {
      id: 5,
      name: "Tv",
      price: 170,
      rating: 4.0,
      category: "Electronics",
      image: "https://m.media-amazon.com/images/I/81pieXC63IL.jpg",
    },

     {
      id: 6,
      name: "Drone",
      price: 129,
      rating: 4.4,
      category: "Electronics",
      image: "https://m.media-amazon.com/images/I/71sfGvhRPCL._AC_UL480_FMwebp_QL65_.jpg"
    
    },


    {
      id: 7,
      name: "Camera",
      price: 159,
      rating: 4.8,
      category: "Electronics",
      image: "https://m.media-amazon.com/images/I/81rDMIApSZL._AC_UF480,480_SR480,480_.jpg",
    },

     {
      id: 8,
      name: "Dell Gaming OptiPlex Desktop RGB Computer PC",
      price: 450,
      rating: 4.1,
      category: "Electronics",
      image: "https://m.media-amazon.com/images/I/81h9A4fxERL._AC_UY327_FMwebp_QL65_.jpg",
    },

    {
    id: 9,
    name: "BIYLACLESEN Women's 3-in-1 Snowboard Jacket Winter Coats",
    price: 56.99,
    rating: 4.1,
    category: "Womens Clothing",
    image: "https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_t.png",
    }, 

     {
      id: 10,
      name: "Rolex",
      price: 21995,
      rating: 4.8,
      category: "Watches",
      image: "https://m.media-amazon.com/images/I/712BY6k-jJL._AC_SY675_.jpg",
    },
    {
      id: 11,
      name: "Saks Fifth Avenue, Double-Breasted Wool Blazer",
      price: 1198,
      rating: 4.0,
      category: "Mens Clothing",
      image: "https://m.media-amazon.com/images/I/51-nxONYKHL._AC_SY741_.jpg",
    },
    {
      id: 12,
      name: "Solid Gold Petite Micropave",
      price: 168,
      rating: 3.5,
      category: "Jewelery",
      image: "https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_t.png"
    },


    {
      id: 13,
      name: " Hoodie Sweatsuit Sets Plus Size Fall Fashion Clothes Airport Travel Pants",
      price: 58,
      rating: 4.0,
      category: "Womens Clothing",
      image: "https://m.media-amazon.com/images/I/51jSX2kEziL._AC_SY550_.jpg",
    },

    {
      id: 14,
      name: "Lola Rose Dainty Women's Wrist Watch: Green Malachite Dial",
      price: 170,
      rating: 4.0,
      category: "Wathes",
      image: "https://m.media-amazon.com/images/I/81kScKis0AL._AC_SY695_.jpg",
    },

     {
      id: 15,
      name: "White Gold Plated Princess",
      price: 9.99,
      rating: 4.4,
      category: "Jewelery",
      image: "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_t.png"
    
    },


    {
      id: 16,
      name: "Jersy",
      price: 47,
      rating: 4.8,
      category: "Mens Clothing",
      image: "https://m.media-amazon.com/images/I/61OavdqlrkL._AC_SX569_.jpg",
    },

  ];

  const filteredProducts = Products
  .filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
  .filter(item => category === "All" ? true : item.category === category);

if (sort === "low-high") {
  filteredProducts.sort((a, b) => a.price - b.price);
}
if (sort === "high-low") {
  filteredProducts.sort((a, b) => b.price - a.price);
}
if (sort === "rating") {
  filteredProducts.sort((a, b) => b.rating - a.rating);
}

  return (
    <div>

      <Navbar />

       <div className="w-full flex items-center justify-center p-4 rounded-xl ">

      <SearchBar search={search} setSearch={setSearch} />

      <Filter
        category={category}
        setCategary={setCategary}
        sort={sort}
        setSort={setSort}
      />

      </div>

      <div className="product-container">
        {filteredProducts.map((item) => (
          <Productcard key={item.id} product={item} />
        ))}

      </div>

    </div>



  )

}

export default Product