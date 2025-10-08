import React from "react";
import { useParams } from "react-router";
import useProducts from "../Hook/useProducts";
import { updateList } from "../utils/localStorage";

const ProductDetails = () => {
  // const params=useParams()
  // console.log(params)
  const { id } = useParams();
  // console.log(id);

  const { products, loading, error } = useProducts();
  //console.log(products);

  //product id diye khuje ber kora

  // eita string e convert kora hoiche 2 ta te same result asbe
  //const product = products.find((p) => String(p.id) === id);

  // eita id take number e convert kora hoiche
  const product = products.find((p) => p.id === Number(id));

  console.log(product);

  if (loading) return <p>Loading......</p>;

  const { name, image, price, category, description } = product || {};

  //local store e save korar process

  // const handleAddToWishList = () => {

  //   const existingList = JSON.parse(localStorage.getItem("wishlist"));

  //   let updatedList = [];

  //   if (existingList) {
  //     const isDuplicate = existingList.some((p) => p.id === product.id);
  //     if (isDuplicate) return alert("Product all ready existing ");
  //     updatedList = [...existingList, product];
  //   } else {
  //     updatedList.push(product);
  //   }
  //   localStorage.setItem("wishlist", JSON.stringify(updatedList));
  // };

  return (
    <div className="card bg-base-100 border shadow-sm ">
      <figure className="h-84  overflow-hidden">
        <img className="w-full object-cover" src={image} alt="Furniture" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <p>{description}</p>
        <p>{category}</p>
        <p>price: ${price} </p>
        <div className="card-actions justify-end">
          <button
            onClick={() => updateList(product)}
            className="btn btn-outline"
          >
            Add To Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
