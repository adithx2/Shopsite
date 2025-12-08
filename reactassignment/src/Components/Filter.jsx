const Filter = ({ category, setCategary, sort, setSort }) => {
    return (
        <div className="filter-container flex gap-4 py-4">

            <select value={category} onChange={(e) => setCategary(e.target.value)} className="border-2 border-blue-600 rounded-md p-2 w-40">

                <option value="All">All Categories</option>
                <option value="Electronics">Electronics </option>
                <option value="Mens Clothing">Mens Clothing</option>
                <option value="Jewelery">Jewelery </option>
                <option value="Womens Clothing">Womens Clothing</option>
                <option value="Watches">Watches</option>
            </select>

            <select value={sort} onChange={(e) => setSort(e.target.value)} className="border-2 border-blue-600 rounded-md p-2 w-40">
                <option value="">Sort By</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
                <option value="rating">Rating</option>
            </select>

        </div>
    );
};

export default Filter;