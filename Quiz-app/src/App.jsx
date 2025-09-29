import React from 'react'
import CustomerAdd from './CustomerAdd'
//import RecipientAdd from'./RecipientAdd'
import CustomerView from './CustomerView'
import {Provider} from 'react-redux'
 import {store} from './Store';
const App = () => {
  return (
    <Provider store={store}>
    <div>
      <CustomerAdd/>
     {/* <RecipientAdd/> */}
     <CustomerView/>
    </div>
    </Provider>
  )
}

export default App