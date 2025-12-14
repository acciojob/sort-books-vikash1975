import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchBooks = createAsyncThunk(
  "books/fetchBooks",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch(
        "https://openlibrary.org/search.json?q=react"
      );
      if (!res.ok) throw new Error("Failed to fetch books");

      const data = await res.json();
      return data.docs.slice(0, 20); // limit
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const Slice = createSlice({
  name: "books",
  initialState: {
    list: [],
    loading: false,
    error: null,
    sortBy: "title",
    order: "asc",
  },

  reducers: {
    sortBooks: (state, action) => {
      const { field, order } = action.payload;

      state.list.sort((a, b) => {
        const A =
          field === "author"
            ? (a.author_name?.[0] || "").toLowerCase()
            : field === "publisher"
            ? (a.publisher?.[0] || "").toLowerCase()
            : (a.title || "").toLowerCase();

        const B =
          field === "author"
            ? (b.author_name?.[0] || "").toLowerCase()
            : field === "publisher"
            ? (b.publisher?.[0] || "").toLowerCase()
            : (b.title || "").toLowerCase();

        return order === "asc"
          ? A.localeCompare(B)
          : B.localeCompare(A);
      });

      state.sortBy = field;
      state.order = order;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { sortBooks } = Slice.actions;
export default Slice.reducer;

