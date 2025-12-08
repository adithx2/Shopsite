 const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="flex justify-center my-6 px-4">
    <input
      type="text"
      placeholder="Search products..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="search-input border-2 border-blue-600 rounded-md p-2 w-80 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
    </div>
  );
};

export default SearchBar;