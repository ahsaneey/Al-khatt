import Swal from 'sweetalert2';

export const CheckOutLogic = async (cartItems, totalAmount, dispatch, navigate, clearCartAction) => {
  
  
  const user = JSON.parse(localStorage.getItem("user"));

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

  // Confirmation Alert
  const result = await Swal.fire({
    title: "Proceed to Purchase?",
    text: `Total Amount: $${totalAmount}`,
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#d4c5b3",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, Pay Now",
    background: "#141c1a",
    color: "#d4c5b3",
  });

  if (result.isConfirmed) {
    const orderData = {
      id: `ORD-${Date.now()}`,
      userId: user?.id,
      userName: user?.name || user?.email || "Guest User", 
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
 
  dispatch({ type: "cart/clearCart" }); 
  
  console.log("Order Saved Successfully");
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