import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getOrder } from "../../services/apiRestaurant";

function SearchOrder() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!query) return;
    navigate(`/order/${query}`);
    setQuery("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Search order#"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="transition-[width] duration-400 w-28 rounded-full bg-yellow-100 px-3 py-2 text-sm placeholder:text-stone-400 focus:w-36 sm:focus:w-72 sm:w-64 focus:outline-none
        focus:text-stone-600
        focus:ring
        focus:ring-opacity-50
        focus:ring-yellow-500

        "
      />
    </form>
  );
}

export default SearchOrder;
