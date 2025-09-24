import { createBrowserRouter } from 'react-router-dom';
import {Home} from './pages/Home';
import {ProductListing} from './pages/ProductListing';
import {ProductDetails} from './pages/ProductDetails';
import {Cart} from './pages/Cart';
import {Checkout} from './pages/Checkout';
import {Account} from './pages/Account';
import {SignIn} from './pages/SignIn';
import {Navbar} from './components/Navbar';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navbar />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'products',
        element: <ProductListing />,
      },
      {
        path: 'products/:productId',
        element: <ProductDetails />,
      },
      {
        path: 'cart',
        element: <Cart />,
      },
      {
        path: 'checkout',
        element: <Checkout />,
      },
      {
        path: 'account',
        element: <Account />,
      },
      {
        path: 'signin',
        element: <SignIn />,
      },
    ],
  },
]);

export default router;