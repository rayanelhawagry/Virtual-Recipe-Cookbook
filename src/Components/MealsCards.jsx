import React from 'react'

export default function MealsCards({ mealsList }) {
    return (
        <>
            <div className="meals-cards">
                {mealsList.map(card =>
                    <div className='shadow-lg/20 flex flex-col justify-center items-center my-2' key={card.idMeal}>
                        <div>
                            <img src={card.strMealThumb} alt={card.strCountry} />
                        </div>
                        <div className='p-3'>
                            <h2 className='text-[#363636] font-bold text-center text-xl'>{card.strMeal}</h2>
                            <button className='viewRecipe-btn'>View Recipe</button>
                        </div>
                    </div>)}
            </div>
        </>
    )
}
