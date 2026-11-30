import React, { useEffect, useState } from 'react'
import Cover from '../Components/Cover'
import SearchBar from '../Components/SearchBar'
import Categories from '../Components/Categories'
import MealsCards from '../Components/MealsCards';
import { getAllMealsAPI, getMealsAPI } from '../Services/MealsServices';

export default function Home() {
    const [currentCategory, setCurrentCategory] = useState('All')
    const [mealsList, setMealsList] = useState([])
    console.log(currentCategory)

    async function getMeals() {
        if (currentCategory === 'All') {
            const response = await getAllMealsAPI()
            setMealsList(response.meals)
        }
        else {
            const response = await getMealsAPI(currentCategory)
            setMealsList(response.meals)
        }
    }

    console.log(mealsList)

    useEffect(() => {
        getMeals()
    }, [currentCategory])


    return (
        <>
            <Cover />
            <SearchBar />
            <Categories setCurrentCategory={setCurrentCategory} />
            <MealsCards mealsList={mealsList} />
        </>
    )
}
