import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/cases';

export const getCases = createAsyncThunk('cases/getAll', async (_, thunkAPI) => {
  try {
    const token = thunkAPI.getState().auth.user.token;
    const config = { headers: { Authorization: `Bearer ${token}` } };
    const response = await axios.get(API_URL, config);
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    return thunkAPI.rejectWithValue(message);
  }
});

export const createCase = createAsyncThunk('cases/create', async (caseData, thunkAPI) => {
  try {
    const token = thunkAPI.getState().auth.user.token;
    const config = { headers: { Authorization: `Bearer ${token}` } };
    const response = await axios.post(API_URL, caseData, config);
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    return thunkAPI.rejectWithValue(message);
  }
});

export const syncCase = createAsyncThunk('cases/sync', async (id, thunkAPI) => {
  try {
    const token = thunkAPI.getState().auth.user.token;
    const config = { headers: { Authorization: `Bearer ${token}` } };
    const response = await axios.post(`${API_URL}/${id}/sync`, {}, config);
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || error.message;
    return thunkAPI.rejectWithValue(message);
  }
});

const caseSlice = createSlice({
  name: 'cases',
  initialState: {
    cases: [],
    isError: false,
    isSuccess: false,
    isLoading: false,
    message: '',
  },
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isSuccess = false;
      state.isError = false;
      state.message = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCases.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getCases.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.cases = action.payload;
      })
      .addCase(getCases.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(createCase.fulfilled, (state, action) => {
        state.cases.push(action.payload);
      })
      .addCase(syncCase.fulfilled, (state, action) => {
        state.cases = state.cases.map((c) =>
          c._id === action.payload._id ? action.payload : c
        );
      });
  },
});

export const { reset } = caseSlice.actions;
export default caseSlice.reducer;
