import { createSlice, nanoid } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

const initialState = {
  pastes: localStorage.getItem("pastes")
    ? JSON.parse(localStorage.getItem("pastes"))
    : [],
};

export const pasteSlice = createSlice({
  name: "paste",
  initialState,
  reducers: {
    addToPastes: (state, action) => {
      const { title, content } = action.payload;
      const paste = {
        id: nanoid(),
        title,
        content,
        createdAt: new Date().toLocaleDateString('en-IN',{
          day:'numeric',
          month:'short',
          year:'numeric'
        })
        
      };
      state.pastes.push(paste);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste Created Successfully");
    },
    updateToPastes: (state, action) => {
      const { title, content } = action.payload;
      const paste = {
        id: nanoid(),
        title,
        content,
        updatedAt: new Date().toISOString(),
      };
      state.pastes.push(paste);
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast.success("Paste Updated Successfully");
    },
    resetAllPastes: (state, action) => {
      state.pastes = [];
      localStorage.removeItem("pastes");
    },
    removeFromPastes: (state, action) => {
      state.pastes = state.pastes.filter(
        (paste) => paste.id !== action.payload
      );
      localStorage.setItem("pastes", JSON.stringify(state.pastes));
    },
  },
});

export const { addToPastes, updateToPastes, resetAllPastes, removeFromPastes } =
  pasteSlice.actions;

export default pasteSlice.reducer;
