
import React from 'react';

function SearchBar({ searchQuery, onSearchChange, onClear }) {
  return (
    <div className="search-container">

      {/*this allows the user type in the 
      product they are searching for, then send the search query to the on serchchange*/}
      <input
        type="text"
        placeholder="Search products by name"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
      />

      {/* the button is used to clear the search bar and
       return the page to its original state when clicked/the products
       , it appears when there's something on the search bar*/}
      {searchQuery && (
        <button onClick={onClear} className="clear-btn">
          x
        </button>
      )}
    </div>
  );
}

export default SearchBar