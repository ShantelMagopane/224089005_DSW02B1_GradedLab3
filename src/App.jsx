
import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import ProductList from './components/ProductsList';
import './App.css';

function App() {

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  {/* creates a function fetchproducts 
    and it's responsible for getting products from the API */}
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    
    {/* fetching the products from the API and storing the data */}
    try {
      const response = await fetch('https://dummyjson.com/products');
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      setProducts(data.products);
      setFilteredProducts(data.products);
      } catch (err) {
        setError('Failed to load products. Please try again.');
      } finally {
        setLoading(false);
      }
  };

  {/* handling the search and also filtering the 
    products based on what the user typed on the search bar */}
  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product =>
        product.title.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  };

  {/* this clears the search bar and displays products again */}
  const clearSearch = () => {
    setSearchQuery('');
    setFilteredProducts(products);
  };

  {/* this displays "loading products" while they are being fetched from the API */}
  if (loading) {
    return (
      <div className="App">
        <div className="loading">Loading products</div>
      </div>
    );
  }

  {/*displays a error message when fetching fails, and also displays the retry button */}
  if (error) {
    return (
      <div className="App">
        <div className="error">
          {error}
          <button onClick={fetchProducts}>Retry</button>
        </div>
      </div>
    );
  }

  {/* Displays the main page/ all the content */}
  return (
    <div className="App">
      <h1>Products Catalog</h1>
      <SearchBar 
        searchQuery={searchQuery} 
        onSearchChange={handleSearch}
        onClear={clearSearch}
      />
      <div className="results-count">
        {filteredProducts.length} products found
      </div>
      <ProductList products={filteredProducts} />
    </div>
  );
}

export default App