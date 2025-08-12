import React ,{Fragment}from 'react'
import Header from '../Header/Header';

import Footer from '../Footer/Footer';
import Routers from '../../routers/Routers';
import CustomerLoggedInHeader from '../Header/CustomerLoggedInHeader';

const LoggedInLayout = () => {
    const isLoggedIn = !!localStorage.getItem('token'); // Check if the token is present in local storage

    return (
      <Fragment>
        <CustomerLoggedInHeader/>
        <div>
          <Routers />
        </div>
        <Footer />
      </Fragment>
    );
}

export default LoggedInLayout