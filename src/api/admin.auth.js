import axios from "./axios";  
  
export const getAllUsersRequest = () => axios.get(`/admin/users`);  
export const getAllServicesRequest = () => axios.get(`/admin/services`);  
export const getAllBookingsRequest = () => axios.get(`/admin/bookings`);  
export const blockUserRequest = (userId) => axios.put(`/admin/users/${userId}/block`);  
export const unblockUserRequest = (userId) => axios.put(`/admin/users/${userId}/unblock`);