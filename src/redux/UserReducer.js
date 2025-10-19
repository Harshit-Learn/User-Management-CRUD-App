import { createSlice } from "@reduxjs/toolkit";
import { userList } from "../Data";

const userSlice = createSlice({
  name: "users",
  initialState: userList,
  reducers: {
    //logic: crud
    //add logic
    addUser: (state, action) => {
      console.log("Action user", action);
      state.push(action.payload);
    },

    //update logic
    updateUser: (state, action) => {
            const { id, name, email } = action.payload;
            const uu = state.find(user => user.id == id);
            if (uu) {
                uu.name = name;
                uu.email = email;
            }
        },

    //delete logic
    deleteUser: (state, action) => {
      const { id } = action.payload;
      return state.filter((user) => user.id !== id);
    },
  },
});

export const { addUser, updateUser , deleteUser } = userSlice.actions;
export default userSlice.reducer;
