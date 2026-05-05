import { useSelector,useDispatch } from "react-redux";
import { removeFromCart } from "../redux/cartSlice";

const cart=()=>{
    const items=useSelector(state=>state.cart.items);
    const dispatch =useDispatch();

    return(
        <div>
            <h2>Cart</h2>
            {items.length===0?(
                <p>Empty</p>
            ):(
                items.map(item=>(
                    <div key={item.id}>
                        {item.name}
                        <button onClick={()=>dispatch(removeFromCart(item.id))}>
                            Remove
                        </button>
                        </div>
                ))
            )}


        </div>
    )
}