import React, { useState } from 'react'
import Cover from '../Components/Cover'
import SearchBar from '../Components/SearchBar'
import Categories from '../Components/Categories'
import MealsCards from '../Components/MealsCards';

export default function Home() {
    const [currentCategory, setCurrentCategory] = useState('')
    console.log(currentCategory)


    return (
        <>
            <Cover />
            <SearchBar />
            <Categories setCurrentCategory={setCurrentCategory} />
            <MealsCards />
        </>
    )
}
