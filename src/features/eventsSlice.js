
import { createSlice } from '@reduxjs/toolkit';

const initialState = [
  { id: 1, title: 'AI Conference', date: '2025-09-15', description: 'A deep dive into AI.', image: 'ai.png' },
  { id: 2, title: 'Coding Bootcamp', date: '2025-10-05', description: 'Learn to code in a week.', image: 'coding.png' },
  { id: 3, title: 'Tech Expo', date: '2025-11-01', description: 'Showcasing new tech.', image: 'expo.png' },
  { id: 4, title: 'Game Jam', date: '2025-11-20', description: 'Make a game in 48 hours!', image: 'gamejam.png' },
  { id: 5, title: 'Hackathon', date: '2025-12-01', description: 'Solve problems with code.', image: 'hackathon.png' },
  { id: 6, title: 'Meetup', date: '2025-12-15', description: 'Networking and fun.', image: 'meetup.png' },
  { id: 7, title: 'Tech Talk', date: '2026-01-05', description: 'Learn from experts.', image: 'techtalk.png' },
];

const eventsSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {},
});

export const selectEvents = (state) => state.events;
export default eventsSlice.reducer;
