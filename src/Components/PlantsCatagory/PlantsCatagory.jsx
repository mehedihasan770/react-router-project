const PlantsCatagory = ({categories, buttonTogol, handleButton}) => {

    return (
        <>  
            <div className='flex justify-between items-center w-fit mx-auto space-x-2 pt-3'>
                {
                categories.map(categorie => (
                    <div key={categorie.id}>
                        <button onClick={() => handleButton(categorie.id)} className={`btn w-[155px] ${buttonTogol === categorie.id ? 'bg-amber-400' : 'bg-emerald-400 text-black'}`}>{categorie.category_name}</button>
                    </div>
                ))
                }
            </div>
        </>
    );
};

export default PlantsCatagory;