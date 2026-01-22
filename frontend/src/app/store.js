import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/authSlice";
import servicesListReducer from "../features/servicesListSlice";
import serviceDetailReducer from "../features/serviceDetailSlice";
import usersListReducer from "../features/usersListSlice";
import profileReducer from "../features/profileSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    servicesList: servicesListReducer,
    serviceDetail: serviceDetailReducer,
    usersList: usersListReducer,
    profile: profileReducer,
  },
});

export default store;
