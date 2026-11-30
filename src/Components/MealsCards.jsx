import React from 'react'
import Card from './Card'

export default function MealsCards({ mealsList }) {
    return (
        <>
            <div className="meals-cards">
                {mealsList.map(card => <Card />)}
            </div>
        </>
    )
}
