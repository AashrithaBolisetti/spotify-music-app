import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import mockSongs from '../../services/mockSongs'

export const getSongs = createAsyncThunk(
  'music/getSongs',
  async () => {
    return mockSongs
  }
)

const musicSlice = createSlice({
  name: 'music',
  initialState: {
    songs: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getSongs.pending, (state) => {
        state.loading = true
      })
      .addCase(getSongs.fulfilled, (state, action) => {
        state.loading = false
        state.songs = action.payload
      })
      .addCase(getSongs.rejected, (state) => {
        state.loading = false
        state.error = 'Failed to load songs'
      })
  },
})

export default musicSlice.reducer
