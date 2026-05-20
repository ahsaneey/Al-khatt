import api from '../api/api'

// 1. REGISTER USER
export const registerUser = async (userData) => {
    try {
        const check = await api.get(`/users?email=${userData.email}`);

        if (check.data.length > 0) {
            throw new Error('Email already exists');
        }

      
        const newUser = {
            ...userData,
            role: userData.role || "customer", 
            isBlocked: false
        };

        const res = await api.post('/users', newUser);
        return res.data;
    } catch (error) {
        throw new Error(error.message || "Registration failed");
    }
}

// 2. LOGIN USER
export const loginUser = async (email, password) => {
    const res = await api.get(`/users?email=${email}`);
    const data = res.data;

    if (data.length === 0) {
        throw new Error('No account found with this email');
    }

    const user = data[0];

    if (user.isBlocked === true || user.isBlocked === "true") {
        throw new Error('Your account is blocked!.');
    }

    if (user.password !== password) {
        throw new Error('Incorrect password');
    }

    
    if (user.role === "admin") {
        localStorage.setItem('adminUser', JSON.stringify(user));
    } else {
        localStorage.setItem('customerUser', JSON.stringify(user));
    }
    
    return user;
};