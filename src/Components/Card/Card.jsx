const Card = ({plant}) => {
    const {category, description, image, name, price} = plant
    
    return (
        <div className="h-[600px] p-3 shadow-xl rounded-xl flex flex-col justify-between bg-[#15ff00]">
            <div className="h-[340px] overflow-hidden rounded-xl">
                <img className="w-full" src={image} alt="" />
            </div>
            <div>
                <h2 className="text-[24px] font-bold">{name}</h2>
            </div>
            <div className="flex justify-between items-center text-[18px] font-semibold">
                <h3>{category}</h3>
                <h3>price {price}</h3>
            </div>
            <div className="text-justify">
                <p>{description}</p>
            </div>
            <div className="flex justify-between">
                <button className="btn w-[47%] bg-gradient-to-br from-[#f3e142] to-[#6e16da] border-0">Vew cart details</button>
                <button className="btn w-[47%] bg-gradient-to-br from-[#6e16da] to-[#f3e142] border-0">Add to cart</button>
            </div>
        </div>
    );
};

export default Card;