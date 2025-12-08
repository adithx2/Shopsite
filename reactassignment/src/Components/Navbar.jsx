const Navbar = () => {
  return (

    <nav className="navbar bg-blue-200  text-gray-700 px-4 py-2 flex justify-between items-center columns-md-4">
      <h2 className="text-xl font-bold ">Product Store</h2>
      <div className="nav-links m-4 font-sans">


        <a href="Home" className="hover:opacity-80 p-5">Home</a>
        <a href="Products" className="hover:opacity-80 p-5">Products</a>
        <a href="Cart" className="hover:opacity-80 p-5">Add to carts</a>
      </div>

    </nav>
  );
};

export default Navbar;