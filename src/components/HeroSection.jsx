import farmImage1 from "../assets/farmImage1.jpg";
import farmImage2 from "../assets/farmImage2.jpg";

const Herosection = () => {
  return (
    <div className="flex flex-col items-center mt-6 lg:mt-20">
        <h1 className="text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide">Nammalvar Eyarkaiyagam
            <span className="bg-gradient-to-r from-green-600 to-green-700 text-transparent bg-clip-text">{" "} Greetings!</span>
        </h1>
        <p className="mt-10 text-lg text-center text-neutral-500 max-w-4xl">
            Your trusted source for completely organic, traditional farm products in Coimbatore. We offer a wide range of cold-pressed oils, ancient rice varieties, natural spices, pulses, herbal health items, and more, all cultivated following the profound principles of natural farming advocate Thiru. Nammalvar.
        </p>
        <div className="flex flex-wrap justify-center my-10 gap-4 px-4">
            <a href="/products" className="bg-gradient-to-r from-green-600 to-green-700 py-3 px-6 rounded-md text-sm sm:text-base">Explore Our Products</a>
            <a href="#how-to-order" className="py-3 px-6 rounded border text-sm sm:text-base">Contact Us to Order</a>
        </div>
        <div className="flex flex-col lg:flex-row mt-10 justify-center gap-3 sm:gap-4 px-4">
            <img src={farmImage1} alt="Fresh organic produce" className="rounded-lg w-full lg:w-1/2 border border-green-700 shadow-sm shadow-green-400" />
            <img src={farmImage2} alt="Fresh organic produce" className="rounded-lg w-full lg:w-1/2 border border-green-700 shadow-sm shadow-green-400" />
        </div>
        <div className="mt-10 p-4 sm:p-6 bg-blue-600 text-white rounded-lg shadow-lg text-center max-w-2xl mx-auto">
            <h3 className="text-lg sm:text-xl font-semibold mb-2">Phone orders</h3>
            <p className="text-sm sm:text-base">
                Call <a href="tel:+917845980054">+91 78459 80054</a> or <a href="tel:+919500910054">+91 95009 10054</a> for traditional varieties and bulk pricing.
            </p>
        </div>
    </div>
  );
};

export default Herosection
