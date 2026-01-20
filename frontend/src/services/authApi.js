import api from "./axios"
export const signUpUser = (data) => api.post('/auth/signup', data)

