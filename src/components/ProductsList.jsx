
import React from 'react';
import ProductCard from './ProductsCard';

function ProductList({ products }) {

  {/*the if statement checks whether 
    there's products, and if there's no products 
    it displays "no results message " */}

  if (products.length === 0) {
    return (
      <div className="no-results">
        <p>No Results</p>
      </div>
    );
  }

  {/* this part of code displays
     the products using the map function*/}
  return (
    <div className="product-list">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList