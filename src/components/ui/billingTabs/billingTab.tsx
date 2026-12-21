import { useState } from 'react';
import './billingTab.scss'
import Pricecard from '../priceCard/priceCard';
const BillingTab = ()=> {
  const data =[ "monthly" , "yearly"];
  const[plan,setPlan]=useState("yearly");
  // const planActive=data.find((plan)=>plan===plan)
 
  return (
    <>
     <div className="billing-toggle">
    {data.map((cycle)=><button key={cycle} onClick={()=>{ setPlan(cycle)}}> {cycle}</button>)}
   </div>
  <div className="row">
    <div className='plan-section col-md-8'>
       <p>plan :{plan}</p>
       <div className='row g-3'>
         <Pricecard></Pricecard>
       </div>
     
    </div>

     <div className='col-md-4 bg-danger'>
       <div> add cards</div>
     </div>
  </div>
   
  
   
    </>
   
  )
}
export default BillingTab
