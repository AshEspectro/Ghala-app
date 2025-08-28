import React from 'react';

const ProductCard = ({ image, name, price, onAddToCart }) => {
    return (
        <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transform hover:scale-105 transition duration-200">
            {/* Product Image Placeholder */}
            <div
                className="bg-gray-200 rounded-lg h-40 mb-4"
                style={{
                    backgroundImage: `url(${image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            ></div>

            {/* Product Name */}
            <h2 className="font-bold text-lg mb-2">{name}</h2>

            {/* Product Price */}
            <p className="text-green-600 text-md mb-4">${price}</p>

            {/* Add to Cart Button */}
            <button
                onClick={onAddToCart}
                className="bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 transition duration-200"
            >
                Add to Cart
            </button>
        </div>
    );
};

export default ProductCard;