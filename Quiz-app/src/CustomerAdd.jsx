import CustomerView from './CustomerView';
import {useState} from 'react';
import {addCustomer as addCustomerAction}  from './Slices/CustomerSlice'
import {useDispatch} from 'react-redux';
const CustomerAdd = () => {
    const [Input,setInput]=useState(" ");
    const dispatch=useDispatch();
    //const [Customers,setCustomers]=useState([])
   function addCustomer(){
    if(Input){
    //setCustomers((previousState)=>[...previousState,Input])
        dispatch(addCustomerAction(Input))
    setInput("");
  }
   
}


  return (
    <>
         <div> 
        <h1>React redux customer example</h1>
        <h3>Add new customer</h3>
        <input type="text" value={Input} onChange={((e)=>setInput(e.target.value))}/>
        <button onClick={addCustomer}>Add</button>
    </div>
        {/* <CustomerView Customers={Customers}/> */}
    </>
    
  )
}

export default CustomerAdd