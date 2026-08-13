
function ProductCard({product}){

    return(
        <div>
            {/*display the product's image */}
            <img src={product.thumbnail} 
            alt={product.title} 
            className="product-image">
            </img>
            {/*displaying the product's tittle,
            price and the category it falls under*/}
            <h3 className="product-title">{product.title}</h3>
            <p className="product-price">${product.price}</p>
            <p className="product-category">{product.category}</p>

        </div>
    );
}

export default ProductCard