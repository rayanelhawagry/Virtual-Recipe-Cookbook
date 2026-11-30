import React from 'react'

export default function MealsCards({ mealsList }) {
    return (
        <>
            <div className="meals-cards">
                {mealsList.map(card =>
                    <div className='shadow-lg/20 flex flex-col justify-center items-center my-2 border-2 border-[#F2CE4F]' key={card.idMeal}>
                        <div>
                            <img src={card.strMealThumb} alt="Meal" />
                        </div>
                        <div className='p-3 flex flex-col justify-center items-center'>
                            <h2 className='text-[#363636] font-bold text-center text-xl'>{card.strMeal.split(" ", 2).join(" ")}</h2>
                            <button className='viewRecipe-btn'>View Recipe</button>
                        </div>
                    </div>)}
            </div>
        </>
    )
}
