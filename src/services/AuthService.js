import api from '../api/api'

export const registerUser=async (userData)=>{
    try{
        const check =await api.get(`/users?email=${userData.email}`);

        if(check.data.length>0){
            throw new Error('Email already exists')
        }

        const res= await api.post('/users',userData);
        return res.data;
    }catch(error){
        throw new Error(error.message || "Registration failed")
    }
}


export const loginUser=async(email,password)=>{
    const res=await api.get(`/users?email=${email}`);
    const data=res.data;

    if(data.length===0){
        throw new Error('No account found with this email')
    }
    const user=data[0];

    if(user.password !==password){
        throw new Error('Incorrect password')
    }
    localStorage.setItem('loggedUser',JSON.stringify(user))
    return user;
}
export const logoutUser = () => {
  localStorage.removeItem("loggedUser");
};