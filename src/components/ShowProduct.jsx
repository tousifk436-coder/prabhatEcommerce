import React, { useEffect, useRef, useState } from "react";
import ProductCard from "./ProductCard";
import { useProduct } from "../context/ProductState";

function ShowProduct({ home = false }) {
  const [page, setPage] = useState(1);
  const [totalPage, setTotalPage] = useState(null);
  
  const { product, setProduct, category, changer } = useProduct();

  const fetchProduct = async () => {
    const response = await fetch(
      `http://localhost:8000/api/v3.2/product/all?category=${category}&page=${page}&perpage=12`,
    );
    const data = await response.json();
    setTotalPage(data.page);
    setProduct((prevProduct)=>[...prevProduct, ...(data?.product)]);
    console.log(data);
  };

  const loadMoreFun = () => {
    setPage(page + 1);
  };

  useEffect(() => {
    fetchProduct();
  }, [page, category, changer]);

  return (
    <section className="max-w-7xl mx-auto p-12 ">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8">
        {product?.map((elm, i) => {
          return (
            <ProductCard
              key={elm.title + i}
              image={elm.thumbnail}
              title={elm.title}
              price={elm.price}
              rating={elm.rating}
              description={elm.description}
              discountPercentage={elm.discountPercentage}
              id={elm._id}
              product={elm}
            />
          );
        })}
      </div>

      <div className="flex justify-center items-center mt-15">
        <button
          className="font-medium bg-red-500 py-2 px-4 rounded-sm text-white hover:bg-white hover:outline-1 hover:outline-red-500 hover:text-red-600"
          onClick={loadMoreFun}
        >
          See More...
        </button>
      </div>
    </section>
  );
}

export default ShowProduct;
