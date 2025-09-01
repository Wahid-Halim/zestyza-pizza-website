import { Link } from 'react-router-dom';

function EmptyCart() {
  return (
    <div className='px-6 py-5'>
      <Link to="/menu">&larr; Back to menu</Link>

      <p className='mt-3 font-semibold'>Your cart is still empty. Start adding some pizzas :)</p>
    </div>
  );
}

export default EmptyCart;
