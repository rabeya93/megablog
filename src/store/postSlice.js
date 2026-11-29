import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  posts: [],
};

const postSlice = createSlice({
  name: "post",
  initialState,
  reducers: {
    // shob post ekshathe boshano (Appwrite theke ane)
    setPosts: (state, action) => {
      state.posts = action.payload;
    },
    // notun post sobar upore jog kora
    addPost: (state, action) => {
      state.posts.unshift(action.payload);
    },
    // ekta post update kora
    updatePost: (state, action) => {
      const index = state.posts.findIndex((p) => p.$id === action.payload.$id);
      if (index !== -1) state.posts[index] = action.payload;
    },
    // ekta post muche fela
    removePost: (state, action) => {
      state.posts = state.posts.filter((p) => p.$id !== action.payload);
    },
  },
});

export const { setPosts, addPost, updatePost, removePost } = postSlice.actions;

export default postSlice.reducer;
