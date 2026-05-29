import Swal from 'sweetalert2';
import axios from 'axios';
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
      title: 'Shipping & Payment',
      background: "#141c1a",
      color: "#d4c5b3",
      confirmButtonColor: "#d4c5b3",
      confirmButtonText: 'Place Order',
      showCancelButton: true,
      cancelButtonColor: "#3085d6",
      html: `
        <div style="display: flex; gap: 20px; font-family: sans-serif; text-align: left; max-height: 420px; overflow-y: auto;">
          
          <div style="flex: 1.2; padding-right: 15px; border-right: 1px solid rgba(255,255,255,0.1);">
            <label style="opacity: 0.6; display:block; margin-bottom: 5px; font-size: 12px;">Full Name</label>
            <input id="swal-name" type="text" class="swal2-input" value="${user?.name || ''}" placeholder="John Doe" style="background: rgba(255,255,255,0.05); color: white; border: 1px solid rgba(255,255,255,0.1); width: 90%; font-size: 13px; border-radius: 8px; margin-bottom: 12px; margin-left:0; padding: 10px;">
            
            <label style="opacity: 0.6; display:block; margin-bottom: 5px; font-size: 12px;">Email Address</label>
            <input id="swal-email" type="email" class="swal2-input" value="${user?.email || ''}" placeholder="john@example.com" style="background: rgba(255,255,255,0.05); color: white; border: 1px solid rgba(255,255,255,0.1); width: 90%; font-size: 13px; border-radius: 8px; margin-bottom: 12px; margin-left:0; padding: 10px;">

            <label style="opacity: 0.6; display:block; margin-bottom: 5px; font-size: 12px;">Contact Phone Number</label>
            <input id="swal-phone" type="tel" class="swal2-input" placeholder="+91 9876543210" style="background: rgba(255,255,255,0.05); color: white; border: 1px solid rgba(255,255,255,0.1); width: 90%; font-size: 13px; border-radius: 8px; margin-bottom: 12px; margin-left:0; padding: 10px;">
            
            <label style="opacity: 0.6; display:block; margin-bottom: 5px; font-size: 12px;">Delivery Address</label>
            <textarea id="swal-address" class="swal2-textarea" placeholder="House Name, Street, City, Pincode" style="background: rgba(255,255,255,0.05); color: white; border: 1px solid rgba(255,255,255,0.1); width: 90%; font-size: 13px; border-radius: 8px; height: 60px; margin-left:0; padding: 10px;"></textarea>
          </div>

          <div style="flex: 0.8; display: flex; flex-direction: column; justify-content: center; padding-left: 5px;">
            <label style="opacity: 0.8; display:block; margin-bottom: 15px; font-weight: bold; font-size: 14px; color: #d4c5b3;">Payment Method</label>
            
            <div style="display: flex; flex-direction: column; gap: 12px;">
              
              <label style="display: flex; align-items: center; gap: 10px; cursor: pointer; background: rgba(255,255,255,0.03); padding: 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.05);">
                <input type="radio" name="paymentMethod" value="COD" checked style="accent-color: #d4c5b3; transform: scale(1.2);">
                <div>
                  <span style="font-weight: 600; display: block; font-size: 13px;">💵 COD</span>
                  <span style="opacity: 0.5; font-size: 11px;">Cash on Delivery</span>
                </div>
              </label>

              <label style="display: flex; align-items: center; gap: 10px; cursor: pointer; background: rgba(255,255,255,0.03); padding: 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.05);">
                <input type="radio" name="paymentMethod" value="ONLINE" style="accent-color: #d4c5b3; transform: scale(1.2);">
                <div>
                  <span style="font-weight: 600; display: block; font-size: 13px;">💳 Online Pay</span>
                  <span style="opacity: 0.5; font-size: 11px;">UPI, Cards, Netbanking</span>
                </div>
              </label>

            </div>
          </div>

        </div>
      `,
      preConfirm: () => {
        const name = document.getElementById('swal-name').value.trim();
        const email = document.getElementById('swal-email').value.trim();
        const phone = document.getElementById('swal-phone').value.trim();
        const address = document.getElementById('swal-address').value.trim();
        const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
        
        if (!name || !email || !phone || !address) {
          Swal.showValidationMessage('Please fill out all fields!');
        }
        return { name, email, phone, address, paymentMethod };
      }
    });

    if (!formValues) return;

   
    const createOrderPayload = (paymentId = "COD_PAYMENT", status = "PENDING") => ({
      id: `ORD-${Date.now()}`,
      userId: user?.id || "GUEST_USER",
      userName: formValues.name,
      customerDetails: {
        name: formValues.name,
        email: formValues.email,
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
      paymentMethod: formValues.paymentMethod, 
      status: status,
      shippingStatus: "Processing",
      razorpayPaymentId: paymentId,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    });

   
    if (formValues.paymentMethod === "COD") {
      Swal.fire({
        title: 'Placing Order...',
        text: 'Please wait...',
        allowOutsideClick: false,
        background: "#141c1a",
        color: "#d4c5b3",
        didOpen: () => { Swal.showLoading(); }
      });

      try {
        const finalOrderPayload = createOrderPayload("COD_PAYMENT", "PENDING");
        await axios.post("http://localhost:5000/orders", finalOrderPayload);
        
        await showSuccessAlert();
      } catch (e) {
        showErrorAlert();
      }
    } 
    
    
    else {
      const options = {
        key: "rzp_test_SrxlEGVLtZS12A", // 
        amount:Math.round(totalAmount * 100),      
        currency: "INR",
        name: "Calligraphy Studio",
        description: "Art Artwork Purchase",
        
        handler: async function (paymentResponse) {
          Swal.fire({
            title: 'Finalizing Order...',
            text: 'Saving transaction...',
            allowOutsideClick: false,
            background: "#141c1a",
            color: "#d4c5b3",
            didOpen: () => { Swal.showLoading(); }
          });

          try {
            const finalOrderPayload = createOrderPayload(paymentResponse.razorpay_payment_id, "SUCCESS");
            await axios.post("http://localhost:5000/orders", finalOrderPayload);
            
            await showSuccessAlert();
          } catch (e) {
            showErrorAlert();
          }
        },
        prefill: {
          name: formValues.name,
          email: formValues.email,
          contact: formValues.phone
        },
        theme: { color: "#141c1a" },
        modal: {
          ondismiss: function() {
            Swal.fire({
              title: "Payment Cancelled",
              text: "You closed the payment window.",
              icon: "info",
              background: "#141c1a",
              color: "#d4c5b3"
            });
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    }

    
    async function showSuccessAlert() {
      await Swal.fire({
        title: "Order Successful!",
        text: "Your calligraphy is being prepared for delivery.",
        icon: "success",
        background: "#141c1a",
        color: "#d4c5b3",
        confirmButtonColor: "#d4c5b3",
      });

      dispatch(clearCart()); 
      if (user && user.id) {
        await dispatch(clearCartFromServer(user.id));
      }
      navigate("/orders");
    }

    function showErrorAlert() {
      Swal.fire({ 
        title: "Error", 
        text: "Failed to save order. Try again.", 
        icon: "error",
        background: "#141c1a",
        color: "#d4c5b3"
      });
    }

  }
};