//data load er jonno


import Products from "../Pages/Products";
import Wishlist from "../Pages/Wishlist";

export const loadWishlist = () => {
  try {
    const data = localStorage.getItem("wishlist");
    return data ? JSON.parse(data) : [];
  } catch (err) {
    console.log(err);
    return [];
  }
};

//data save er jonno

export const updateList = (product) => {
  const wishlist = loadWishlist();

  try {
    const isDuplicate = wishlist.some((p) => p.id === product.id);
    if (isDuplicate) return alert("Already add");

    const updatedWishlist = [...wishlist, product];
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
  } catch (err) {
    console.log(err);
  }
};





//data remove  er jonno

export const removeFromWishlist=id=>{
    const wishlist=loadWishlist()
    try{
        const  updatedWishlist=wishlist.filter(p=>p.id !==id)  
        
        localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
    }catch (err) {
    console.log(err);
  }
}