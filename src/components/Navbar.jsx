import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import UserContext from './utils/UserContext';
import { useSelector } from 'react-redux';

const Navbar = () => {
	const {loggedInUser} = useContext(UserContext)
	const cart = useSelector((store) => store.cart.items)
	console.log(cart)
	return (
		<div className='flex justify-between items-center px-6 py-2 border-b-2 shadow-md sticky top-0 z-50 bg-amber-200'>
			{/* Logo */}
			<div>
				<img
					className='h-16 w-16 object-cover rounded-full'
					src='https://img.freepik.com/premium-vector/good-food-logo-design_79169-10.jpg?w=2000'
					alt='Good Food Logo'
				/>
			</div>

			{/* Navigation Links */}
			<div>
				<ul className='flex gap-6 text-lg font-medium text-gray-700'>
					<li className='hover:text-orange-500 cursor-pointer transition duration-200'>
						<Link to="/" >Home</Link>
					</li>
					<li className='hover:text-orange-500 cursor-pointer transition duration-200'>
						<Link to="/about">About</Link>
					</li>
					<li className='hover:text-orange-500 cursor-pointer transition duration-200'>
						<Link to="/contact" >Contact Us</Link>
					</li>
					<li className='hover:text-orange-500 cursor-pointer transition duration-200'>
						<Link to="/cart" >Cart ({cart.length})</Link>
					</li>
					<li className='hover:text-orange-500 cursor-pointer transition duration-200 font-bold'>{loggedInUser}</li>
				</ul>
			</div>
		</div>
	);
};

export default Navbar;