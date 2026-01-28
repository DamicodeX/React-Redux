import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProdcutComponent from "./ProductComponent";
import axios from "axios";
import { setProducts } from "../redux/actions/product-action";


const ProductListing = () => {
  const products = useSelector((state) => state);
  console.log("Rroducts in products listing", products);

  const dispatch = useDispatch();

  const fetchProducts = async () => {
    const response = await axios
      .get("https://fakestoreapi.com/products")
      .catch((err) => {
        console.log("Error", err);
      });
    dispatch(setProducts(response.data));
  };

  useEffect(() => {
    fetchProducts();
  }, []);
  return (
    <div className="ui grid container">
      <ProdcutComponent />
    </div>
  );
};

export default ProductListing;
