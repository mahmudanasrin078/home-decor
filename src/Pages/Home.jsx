import React from "react";
import { Link } from "react-router";
import ProductCard from "../Components/ProductCard";
import useProducts from "../Hook/useProducts";
import SkeletonLoader from "../Components/SkeletonLoader";

const Home = () => {
  //const products = useLoaderData();
  // console.log(products);
  //   const featuredProducts = products.slice(0, 6);
  //------------
  //   const data = useProducts();
  //   console.log(data);//products, loading, error ei gulo paowa jabe

  const { products, loading, error } = useProducts();
  const featuredProducts = products?.slice(0, 6);
  //console.log(products);
  //--------------
  return (
    <div>
      <div className="flex justify-between py-5 items-center">
        <h1 className="text-3xl font-semibold">Feature Products</h1>
        <Link className="btn btn-outline" to="/products">
          See All Products
        </Link>
      </div>

      {loading ? (
        <SkeletonLoader />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product}></ProductCard>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
