import Swal from 'sweetalert2';
import { clearCart, clearCartFromServer } from '../redux/cartSlice';

export const CheckOutLogic = async (cartItems, totalAmount, dispatch, navigate) => {
  
  const user = JSON.parse(localStorage.getItem("customerUser"));

  if (cartItems.length === 0) {
    Swal.fire({
      title: "Bag is Empty",
      text: "Please add items before checking out.",
      icon: "info",
      background: "#141c1a",
      color: "#d4c5b3",
      confirmButtonColor: "#d4c5b3",
    });
    return;
  }

  // 1. ആദ്യം പർച്ചേസ് ചെയ്യണോ എന്ന് ചോദിക്കുന്നു
  const result = await Swal.fire({
    title: "Proceed to Purchase?",
    text: `Total Amount: ₹${totalAmount}`,
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#d4c5b3",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, Pay Now",
    background: "#141c1a",
    color: "#d4c5b3",
  });

  if (result.isConfirmed) {
    

    const { value: formValues } = await Swal.fire({
      title: 'Shipping Credentials',
      background: "#141c1a",
      color: "#d4c5b3",
      confirmButtonColor: "#d4c5b3",
      confirmButtonText: 'Submit & Place Order',
      showCancelButton: true,
      cancelButtonColor: "#3085d6",
      html: `
        <div style="text-align: left; font-size: 13px; font-family: sans-serif;">
          <label style="opacity: 0.6; display:block; margin-bottom: 5px;">Contact Phone Number</label>
          <input id="swal-phone" type="tel" class="swal2-input" placeholder="+91 9876543210" style="background: rgba(255,255,255,0.05); color: #white; border: 1px solid rgba(255,255,255,0.1); width: 85%; font-size: 13px; border-radius: 8px; margin-bottom: 15px; margin-left:0;">
          
          <label style="opacity: 0.6; display:block; margin-bottom: 5px;">Delivery Address</label>
          <textarea id="swal-address" class="swal2-textarea" placeholder="House Name, Street, City, Pincode" style="background: rgba(255,255,255,0.05); color: #white; border: 1px solid rgba(255,255,255,0.1); width: 85%; font-size: 13px; border-radius: 8px; height: 70px; margin-left:0;"></textarea>
        </div>
      `,
      
      
      preConfirm: () => {
        const phone = document.getElementById('swal-phone').value.trim();
        const address = document.getElementById('swal-address').value.trim();
        
        if (!phone || !address) {
          Swal.showValidationMessage('Please fill out both phone number and address!');
        }
        return { phone: phone, address: address };
      }
    });

    
    
    if (!formValues) return;

   
    const orderData = {
      id: `ORD-${Date.now()}`,
      userId: user?.id || "GUEST_USER",
      userName: user?.name || user?.email || "Guest User",
      
      customerDetails: {
        name: user?.name || "Customer",
        phone: formValues.phone,
        address: formValues.address
      },
      cartItems: cartItems.map(item => ({
        id: item.id,
        name: item.title || item.name, 
        price: item.price,
        quantity: item.quantity || 1,
        image: item.image || item.img || item.imgURL
      })),
      totalAmount: totalAmount, 
      status: "SUCCESS",
      date: new Date().toLocaleString() 
    };

    try {

      await fetch("http://localhost:5000/orders", { 
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });


      await Swal.fire({
        title: "Order Successful!",
        text: "Your calligraphy is being prepared for delivery.",
        icon: "success",
        background: "#141c1a",
        color: "#d4c5b3",
        confirmButtonColor: "#d4c5b3",
      });

      
      try {
        dispatch(clearCart()); 

        if (user && user.id) {
          await dispatch(clearCartFromServer(user.id));
        }
        
        console.log("Order Saved & Cart Cleared Successfully");
        navigate("/orders"); 
      } catch (e) {
        console.log("Error clearing cart:", e);
        navigate("/orders"); 
      }

    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Payment failed. Try again.",
        icon: "error",
        background: "#141c1a",
        color: "#d4c5b3"
      });
    }
  }
};