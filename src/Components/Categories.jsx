import { NavLink } from 'react-router-dom'

export default function Categories({ currentCategory, setCurrentCategory }) {
    return (
        <>
            <div>
                <h1 className='text-[#363636] font-bold text-center text-3xl'>Categories</h1>
                <ul className='w-[90%] m-auto flex gap-8 flex-wrap my-8 justify-center'>
                    <li><NavLink className='category-navlink' onClick={() => setCurrentCategory('')} to={''}>All</NavLink></li>
                    <li><NavLink className='category-navlink' onClick={() => setCurrentCategory('Beef')} to={'/Category/Beef'}>Beef</NavLink></li>
                    <li><NavLink className='category-navlink' onClick={() => setCurrentCategory('Breakfast')} to={'/Category/Breakfast'}>Breakfast</NavLink></li>
                    <li><NavLink className='category-navlink' onClick={() => setCurrentCategory('Chicken')} to={'/Category/Chicken'}>Chicken</NavLink></li>
                    <li><NavLink className='category-navlink' onClick={() => setCurrentCategory('Dessert')} to={'/Category/Dessert'}>Dessert</NavLink></li>
                    <li><NavLink className='category-navlink' onClick={() => setCurrentCategory('Goat')} to={'/Category/Goat'}>Goat</NavLink></li>
                    <li><NavLink className='category-navlink' onClick={() => setCurrentCategory('Lamb')} to={'/Category/Lamb'}>Lamb</NavLink></li>
                    <li><NavLink className='category-navlink' onClick={() => setCurrentCategory('Miscellaneous')} to={'/Category/Miscellaneous'}>Miscellaneous</NavLink></li>
                    <li><NavLink className='category-navlink' onClick={() => setCurrentCategory('Pasta')} to={'/Category/Pasta'}>Pasta</NavLink></li>
                    <li><NavLink className='category-navlink' onClick={() => setCurrentCategory('Pork')} to={'/Category/Pork'}>Pork</NavLink></li>
                    <li><NavLink className='category-navlink' onClick={() => setCurrentCategory('Seafood')} to={'/Category/Seafood'}>Seafood</NavLink></li>
                    <li><NavLink className='category-navlink' onClick={() => setCurrentCategory('Side')} to={'/Category/Side'}>Side</NavLink></li>
                    <li><NavLink className='category-navlink' onClick={() => setCurrentCategory('Starter')} to={'/Category/Starter'}>Starter</NavLink></li>
                    <li><NavLink className='category-navlink' onClick={() => setCurrentCategory('Vegan')} to={'/Category/Vegan'}>Vegan</NavLink></li>
                    <li><NavLink className='category-navlink' onClick={() => setCurrentCategory('Vegetarian')} to={'/Category/Vegetarian'}>Vegetarian</NavLink></li>
                </ul>
            </div>
        </>
    )
}
