import { configureStore, createSlice } from '@reduxjs/toolkit';

// images (keep these files in src/images/)
import ai from './images/ai.png';
import coding from './images/coding.png';
import expo from './images/expo.png';
import gamejam from './images/gamejam.png';
import hackathon from './images/hackathon.png';
import meetup from './images/meetup.png';
import techtalk from './images/techtalk.png';

const initialState = {
  items: [
    { id: 1, title: 'AI Workshop',    date: '2025-09-01', location: 'DWIT Hall',  img: ai,       club: 'AI' },
    { id: 2, title: 'Coding Contest',  date: '2025-09-05', location: 'Lab 2',      img: coding,   club: 'Programming' },
    { id: 3, title: 'Tech Expo',       date: '2025-09-10', location: 'Auditorium', img: expo,     club: 'Society' },
    { id: 4, title: 'Game Jam',        date: '2025-09-15', location: 'Lab 1',      img: gamejam,  club: 'Gaming' },
    { id: 5, title: 'Hackathon',       date: '2025-09-20', location: 'Hall B',     img: hackathon,club: 'Programming' },
    { id: 6, title: 'Community Meetup',date: '2025-09-25', location: 'Cafeteria',  img: meetup,   club: 'Society' },
    { id: 7, title: 'Tech Talk',       date: '2025-09-30', location: 'Hall A',     img: techtalk, club: 'AI' },
  ]
};

const eventsSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {
    addEvent: (state, action) => {
      state.items.push(action.payload); // {id,title,date,location,img,club}
    }
  }
});

export const { addEvent } = eventsSlice.actions;

export const store = configureStore({
  reducer: {
    events: eventsSlice.reducer
  }
});
