import React,{useState,useRef,useEffect} from 'react'
import { useParams,Link,useNavigate} from 'react-router-dom';
import axios from 'axios';
import Navbar from './Navbar';
import Footer from './Footer';
import Swal from 'sweetalert2';
import { FaCartPlus,FaShopify } from 'react-icons/fa';

export default function ProductDetails() {
    //destructuring of data via state 
    const [data, setData] = useState("")
    const categoryname = useRef("");
    const imgurl = useRef("");
    const  photo=useRef("");
    const  productname=useRef("");
    const  oldprice=useRef("");
    const  newprice=useRef("");
    const  addeddate=useRef("");
    const  qty=useRef("");
    const  descriptions=useRef("");
    const navigate=useNavigate();
    const {id}=useParams();

    //Fetch data via axios.get() using useEffect hooks
    useEffect(()=>{
        axios.get(`http://localhost:5002/product/${id}`)
        .then((response)=>{
            setData(response.data);

        // fetch all data 
        categoryname.current.value=response.data.categoryname;
        imgurl.current.src=response.data.photo;
        photo.current.value=response.data.photo;
        productname.current.value=response.data.productname;
        oldprice.current.value=response.data.oldprice;
        newprice.current.value=response.data.newprice;
        addeddate.current.value=response.data.addeddate;
        qty.current.value=response.data.qty;
        descriptions.current.value=response.data.descriptions;
        })
    },[])

    // add products in cart
    const addProductCarts = async (e) => {
  e.preventDefault();

  const insert = {
    categoryname: categoryname.current.value,
    imgurl: imgurl.current.src,   // use .src here
    photo: photo.current.value,
    productname: productname.current.value,
    oldprice: oldprice.current.value,
    newprice: newprice.current.value,
    addeddate: addeddate.current.value,
    qty: qty.current.value,
    descriptions: descriptions.current.value,
  };

  try {
    Swal.fire({
      title: "Do you want to add in Cart?",
      showDenyButton: true,
      confirmButtonText: "Yes",
      denyButtonText: `No`,
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .post(`http://localhost:5002/cart`, insert)
          .then(() => {
            Swal.fire("Cart added successfully", "", "success");
            navigate("/view-cart");
          })
          .catch((error) => {
            console.error("Error adding to cart:", error);
            Swal.fire("Failed to add to cart", "", "error");
          });
      } else if (result.isDenied) {
        Swal.fire("Continue shopping ", "", "info");
      }
    });
  } catch (error) {
    console.log("error generating", error);
  }
};

        
    

  return (
 <>
  <Navbar />
  <div className="w-full bg-gray-100 min-h-screen py-10">
    <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl flex flex-col md:flex-row p-6 md:p-10 gap-8">
      {/* Image Gallery Section */}
      <div className="md:w-1/2 w-full flex flex-col items-center justify-start">
        <div className="bg-white rounded-xl border border-gray-200 shadow hover:shadow-lg transition w-72 h-72 flex items-center justify-center overflow-hidden">
          <img
            src={photo}
            alt="product"
            ref={imgurl}
            className="w-full h-full object-contain transform hover:scale-110 transition duration-300"
          />
        </div>
        {/* Hidden input for photo */}
        <input type="hidden" ref={photo} readOnly />
      </div>

      {/* Details Section */}
      <div className="md:w-1/2 w-full flex flex-col justify-between">
        <div className="space-y-6">
          <div>
            <span className="text-gray-500 text-sm">Category:</span>
            <div className="text-lg text-blue-800 font-semibold mt-1">
              <input
                type="text"
                readOnly
                ref={categoryname}
                className="w-full border-0 bg-transparent text-blue-900 font-bold text-xl focus:ring-0 p-0"
              />
            </div>
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-700 tracking-tight">
              <input
                type="text"
                readOnly
                ref={productname}
                className="w-full border-0 bg-transparent text-gray-900 font-bold text-2xl focus:ring-0 p-0"
              />
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xl font-bold text-blue-600">
              Rs.{" "}
              <input
                type="text"
                readOnly
                ref={newprice}
                className="w-20 border-0 bg-transparent text-blue-700 font-bold text-xl focus:ring-0 p-0"
              />
            </span>
            <span className="line-through text-gray-500 text-lg">
              Rs.{" "}
              <input
                type="text"
                readOnly
                ref={oldprice}
                className="w-20 border-0 bg-transparent text-gray-500 text-lg focus:ring-0 p-0"
              />
            </span>
            <span className="bg-green-100 text-green-700 font-semibold px-2 py-1 rounded text-sm ml-2">
              Offer Price
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <span className="text-gray-600">Quantity:</span>
              <input
                type="text"
                readOnly
                ref={qty}
                className="w-full border-0 bg-transparent text-lg font-medium text-gray-800 focus:ring-0 p-0"
              />
            </div>
            <div>
              <span className="text-gray-600">Added Date:</span>
              <input
                type="text"
                readOnly
                ref={addeddate}
                className="w-full border-0 bg-transparent text-lg text-gray-800 focus:ring-0 p-0"
              />
            </div>
          </div>

          <div>
            <span className="text-gray-600">Description:</span>
            <input
              type="text"
              readOnly
              ref={descriptions}
              className="w-full border-0 bg-transparent text-base text-gray-700 mt-1 focus:ring-0 p-0"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col md:flex-row gap-5 mt-8">
          <Link to="/" className="md:w-1/2 w-full">
            <button className="w-full bg-green-600 hover:bg-green-700 text-white rounded-lg px-6 py-3 font-semibold flex items-center justify-center gap-2 transition shadow">
              Continue Shopping <FaShopify />
            </button>
          </Link>
          <button
            type="button"
            onClick={addProductCarts}
            className="md:w-1/2 w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6 py-3 font-semibold flex items-center justify-center gap-2 transition shadow"
          >
            Add To Cart <FaCartPlus />
          </button>
        </div>
      </div>
    </div>
  </div>
  <Footer />
</>

  )
}
