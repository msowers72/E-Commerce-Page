import mainimage from './assets/img1.png';
import secondimage from './assets/img2.png';
import thirdimage from './assets/img3.png';

import { FaStar } from 'react-icons/fa';
import { FaStarHalfAlt } from 'react-icons/fa';
import { MdOutlineLocalShipping } from 'react-icons/md';
import { FaDollarSign } from 'react-icons/fa6';

import './App.css';

function App() {
  return (
    <div className="p-4">
      {/*Breadcrumbs */}
      <div className="text-sm text-gray-900">Women / Clothing / Basic Tee</div>
      {/*Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 p-4 gap-4">
        {/* Images */}
        <div className="flex flex-col gap-2">
          <img
            className="rounded-lg shadow-lg"
            src={mainimage}
            alt="women in a t-shirt facing forward"
          />
          <div className="grid grid-cols-2 gap-1">
            <img
              className="rounded-lg shadow-lg"
              src={secondimage}
              alt="women in a t-shirt facing backward"
            />
            <img
              className="rounded-lg shadow-lg"
              src={thirdimage}
              alt="women in a t-shirt facing sideways"
            />
          </div>
        </div>
        {/*Product Info*/}
        <div className="flex flex-col gap-6">
          {/* product Header */}
          <div className="flex justify-between">
            <h1 className="text-3xl font-bold">Basic Tee</h1>
            <p className="text-3xl font-bold">$35</p>
          </div>
          {/* Reviews */}
          <div className="flex items-center">
            <div className="flex">
              <FaStar></FaStar>
              <FaStar></FaStar>
              <FaStar></FaStar>
              <FaStar></FaStar>
              <FaStarHalfAlt></FaStarHalfAlt>
            </div>
            <p className="pl-2 text-sm text-gray-900">See all reviews</p>
          </div>
          {/* Colors */}
          <div className="flex flex-col gap-2">
            <p className="text-sm text-gray-900 font-medium">Color</p>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-yellow-500 rounded-full"></div>
              <div className="w-10 h-10 bg-red-500 rounded-full"></div>
              <div className="w-10 h-10 bg-pink-500 rounded-full"></div>
              <div className="w-10 h-10 bg-indigo-500 rounded-full"></div>
            </div>
          </div>
          {/* Size */}
          <div className="flex flex-col gap-2">
            <p className="text-sm text-gray-900 font-medium">Size</p>
            <div className="flex gap-4">
              <button className="w-10 h-10 bg-gray-100 border-gray-200 border-2 rounded-sm hover:border-indigo-500">
                XS
              </button>
              <button className="w-10 h-10 bg-gray-100 border-gray-200 border-2 rounded-sm hover:border-indigo-500">
                S
              </button>
              <button className="w-10 h-10 bg-gray-100 border-gray-200 border-2 rounded-sm hover:border-indigo-500">
                M
              </button>
              <button className="w-10 h-10 bg-gray-100 border-gray-200 border-2 rounded-sm hover:border-indigo-500">
                L
              </button>
              <button className="w-10 h-10 bg-gray-100 border-gray-200 border-2 rounded-sm hover:border-indigo-500">
                XL
              </button>
            </div>
          </div>
          {/* add to cart */}
          <button className="text-lg bg-indigo-700 text-white rounded-lg p-2 hover:bg-indigo-900">
            ADD TO CART
          </button>
          {/* product description */}
          <div className="flex flex-col gap-3">
            <h2 className="text-md text-gray-900 font-medium">Description</h2>
            <p className="text-md text-gray-900 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam
              excepturi quae porro qui dolorum dolorem nisi error, neque minus
              culpa sed delectus, debitis cum cupiditate quos labore nostrum
              nobis consequatur magnam molestias tenetur consequuntur similique
              aliquid laborum! Corporis ab quidem, vel eligendi rerum incidunt
              nostrum in labore perferendis molestiae maiores eius saepe neque
              debitis praesentium doloremque! Consequuntur consequatur
              perferendis architecto expedita neque. Cum, ipsam? Consectetur,
              ab.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-md text-gray-900 font-medium">Fabric Care</h2>
            <ul className="text-md text-gray-900 list-disc list-inside space-y-2">
              <li>Machine Washable</li>
              <li>Machine Washable</li>
              <li>Machine Washable</li>
              <li>Machine Washable</li>
            </ul>
          </div>
          {/*Features*/}
          <div className='flex gap-2'>
            <div className="bg-gray-200 p-4 flex flex-col justify-center items-center rouned-lg shadow-lg">
              <MdOutlineLocalShipping className="text-5xl"></MdOutlineLocalShipping>
              <h2 className="text-md">Fast Delivery</h2>
              <p className="text-md">Get you order in 3 days</p>
            </div>
            <div className="bg-gray-200 p-4 flex flex-col justify-center items-center rouned-lg shadow-lg">
              <MdOutlineLocalShipping className="text-5xl"></MdOutlineLocalShipping>
              <h2 className="text-md">Standard Delivery</h2>
              <p className="text-md">Get you order in 5 days</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
