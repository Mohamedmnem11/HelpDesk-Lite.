import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../services/api.js';

export const fetchTickets = createAsyncThunk('tickets/fetch', async (params, thunkAPI) => {
  try {
    const response = await api.get('/tickets', { params });
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || { message: 'Unable to fetch tickets' });
  }
});

export const fetchTicket = createAsyncThunk('tickets/fetchOne', async (id, thunkAPI) => {
  try {
    const response = await api.get(`/tickets/${id}`);
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || { message: 'Unable to fetch ticket' });
  }
});

export const createTicket = createAsyncThunk('tickets/create', async (payload, thunkAPI) => {
  try {
    const response = await api.post('/tickets', payload);
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || { message: 'Unable to create ticket' });
  }
});

export const updateTicketStatus = createAsyncThunk('tickets/status', async ({ id, status }, thunkAPI) => {
  try {
    const response = await api.patch(`/tickets/${id}/status`, { status });
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || { message: 'Unable to update status' });
  }
});

export const assignTicket = createAsyncThunk('tickets/assign', async ({ id, assignedTo }, thunkAPI) => {
  try {
    const response = await api.patch(`/tickets/${id}/assign`, { assignedTo });
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || { message: 'Unable to assign ticket' });
  }
});

export const addTicketNote = createAsyncThunk('tickets/addNote', async ({ id, note }, thunkAPI) => {
  try {
    const response = await api.post(`/tickets/${id}/notes`, { note });
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data || { message: 'Unable to add note' });
  }
});

const ticketSlice = createSlice({
  name: 'tickets',
  initialState: {
    items: [],
    currentTicket: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTickets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTickets.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTickets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchTicket.fulfilled, (state, action) => {
        state.currentTicket = action.payload;
      })
      .addCase(createTicket.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateTicketStatus.fulfilled, (state, action) => {
        if (state.currentTicket?.id === action.payload.id) {
          state.currentTicket = action.payload;
        }
        state.items = state.items.map((ticket) => (ticket.id === action.payload.id ? action.payload : ticket));
      })
      .addCase(assignTicket.fulfilled, (state, action) => {
        if (state.currentTicket?.id === action.payload.id) {
          state.currentTicket = action.payload;
        }
        state.items = state.items.map((ticket) => (ticket.id === action.payload.id ? action.payload : ticket));
      });
  },
});

export default ticketSlice.reducer;
