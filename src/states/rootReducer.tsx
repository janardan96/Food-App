import { combineReducers } from '@reduxjs/toolkit';
import UserReducer from './reducers/userSlice';
import cartReducer from './reducers/cartSlice';

const rootReducer = combineReducers({
  user: UserReducer,
  cart: cartReducer,
});

export default rootReducer;
