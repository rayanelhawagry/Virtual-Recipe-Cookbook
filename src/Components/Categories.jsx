import { NavLink } from 'react-router-dom'

export default function Categories({ setCurrentCategory }) {
    return (
        <>
            <div>
                <h1 className='text-[#363636] font-bold text-center text-3xl'>Categories</h1>
                <ul className='w-[90%] m-auto flex gap-6 flex-wrap my-8 justify-center'>
                    <li><button className='category-btn' onClick={() => setCurrentCategory('All')}>All</button></li>
                    <li><button className='category-btn' onClick={() => setCurrentCategory('Beef')}>Beef</button></li>
                    <li><button className='category-btn' onClick={() => setCurrentCategory('Breakfast')}>Breakfast</button></li>
                    <li><button className='category-btn' onClick={() => setCurrentCategory('Chicken')}>Chicken</button></li>
                    <li><button className='category-btn' onClick={() => setCurrentCategory('Dessert')}>Dessert</button></li>
                    <li><button className='category-btn' onClick={() => setCurrentCategory('Goat')}>Goat</button></li>
                    <li><button className='category-btn' onClick={() => setCurrentCategory('Lamb')}>Lamb</button></li>
                    <li><button className='category-btn' onClick={() => setCurrentCategory('Miscellaneous')}>Miscellaneous</button></li>
                    <li><button className='category-btn' onClick={() => setCurrentCategory('Pasta')}>Pasta</button></li>
                    <li><button className='category-btn' onClick={() => setCurrentCategory('Pork')}>Pork</button></li>
                    <li><button className='category-btn' onClick={() => setCurrentCategory('Seafood')}>Seafood</button></li>
                    <li><button className='category-btn' onClick={() => setCurrentCategory('Side')}>Side</button></li>
                    <li><button className='category-btn' onClick={() => setCurrentCategory('Starter')} to={'/Category/Starter'}>Starter</button></li>
                    <li><button className='category-btn' onClick={() => setCurrentCategory('Vegan')}>Vegan</button></li>
                    <li><button className='category-btn' onClick={() => setCurrentCategory('Vegetarian')}>Vegetarian</button></li>
                </ul>
            </div>
        </>
    )
}
