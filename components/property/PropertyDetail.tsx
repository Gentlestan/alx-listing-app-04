import { PropertyProps } from "@/interfaces";
import BookingSection from "./BookingSection";
import ReviewSection from "./ReviewSection";
import PropertyTabs from "./PropertyTabs";

const PropertyDetail: React.FC<{property: PropertyProps}> = ({property}) => {
    return (
        <div className="container mx-auto p-6">
            <h1 className="text-4xl font-bold">{property.name}</h1>
            <div className="flex items-center space-x-2 mt-2">
                <span className="text-yellow-500">{property.rating} stars</span>
                <span>{property.address.city}, {property.address.country}</span>
            </div>
            {/* Image Grid */}
               
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[400px]">
                {/* Left - big hero */}
                <img
                    src={property.images[0]}
                    alt={`${property.name} hero`}
                    className="w-full h-[400px] object-cover rounded-lg"
                />

                {/* Right side */}
                <div className=" hidden md:grid grid-rows-2 gap-4">
                    {/* Top right */}
                    <img
                    src={property.images[1]}
                    alt={`${property.name} top`}
                    className="w-full h-[190px] object-cover rounded-lg"
                    />
                    {/* Bottom row */}
                    <div className="grid grid-cols-2 gap-4">
                    <img
                        src={property.images[2]}
                        alt={`${property.name} bottom left`}
                        className="w-full h-[190px] object-cover rounded-lg"
                    />
                    <img
                        src={property.images[3]}
                        alt={`${property.name} bottom right`}
                        className="w-full h-[190px] object-cover rounded-lg"
                    />
                    </div>
                </div>
                </div>
                <div className="flex flex-col lg:flex-row gap-8 mt-6">
                    <div className="flex-1 lg:w-2/3">
                        <PropertyTabs property={property} />
                    </div>
                    <div  className="lg:w-1/3">
                         <div className="sticky top-24">
                            <BookingSection price={property.price}/>
                         </div>
                    </div>
                </div>
            
        </div>
    )
}
export default PropertyDetail