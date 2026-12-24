import { CheckCircle2 } from "lucide-react"
import { orderingOptions } from "../constants";

const OrderingSection = () => {
  return (
    <div id="how-to-order" className="mt-20 px-4">
      <h2 className="text-2xl sm:text-5xl lg:text-6xl text-center my-8 tracking-wider">Get Your Farm Fresh Goodness</h2>
      <div className="flex flex-wrap gap-4 sm:gap-6 lg:gap-8 justify-center">
        {orderingOptions.map((option, index) => (
          <div key={index} className="w-full sm:w-1/2 lg:w-1/3 max-w-xs">
            <div className="p-6 sm:p-10 border border-neutral-700 rounded-xl h-full flex flex-col">
              <p className="text-2xl sm:text-3xl mb-6 sm:mb-8">{option.title}</p>
              {option.price && <p className="text-lg sm:text-xl mb-4 sm:mb-6 text-neutral-400">{option.price}</p>}
              <ul className="space-y-3 flex-grow">
                {option.features.map((feature, index) => (
                  <li key={index} className="mt-4 flex items-start gap-2">
                    <CheckCircle2 className="text-green-500 flex-shrink-0 mt-0.5" size={20} />
                    <span className="text-sm sm:text-base">{feature}</span>
                  </li>
                ))}
              </ul>
              <a href={option.actionLink || "#"} className="inline-flex justify-center items-center text-center w-full h-12 p-5 mt-10 sm:mt-20 tracking-tight text-base sm:text-xl hover:bg-green-900 border border-green-900 rounded-lg transition duration-200 text-sm sm:text-base">{option.actionText || "Learn More"}</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderingSection
