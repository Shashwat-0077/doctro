import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Booking {
  id: string;
  doctorName: string;
  doctorImage: string;
  specialization: string;
  status: 'Upcoming' | 'Completed' | 'Cancelled';
  date: string;
  time: string;
  type: string;
  hasPrescription?: boolean;
  prescriptionText?: string;
}

interface BookingsState {
  appointments: Booking[];
  orders: any[]; // Placeholder for orders
}

const initialState: BookingsState = {
  appointments: [
    {
      id: '1',
      doctorName: 'Dr. Prem',
      doctorImage: 'https://randomuser.me/api/portraits/men/32.jpg', // Placeholder or use local asset if available
      specialization: 'Orthodontist',
      status: 'Upcoming',
      date: 'Tuesday, 13/09/2023',
      time: '10:30 AM',
      type: 'Video Consultation',
      hasPrescription: true,
      prescriptionText: 'Dr. Deepa has suggested some solution', // Matching the image text roughly
    },
    {
      id: '2',
      doctorName: 'Dr. Deepa Godara',
      doctorImage: 'https://randomuser.me/api/portraits/men/33.jpg',
      specialization: 'Orthodontist',
      status: 'Completed',
      date: 'Tuesday, 13/09/2023',
      time: '10:30 AM',
      type: 'Phone Consultation',
    }
  ],
  orders: [],
};

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    addBooking: (state, action: PayloadAction<Booking>) => {
      state.appointments.unshift(action.payload); // Add new booking to the top
    },
  },
});

export const { addBooking } = bookingsSlice.actions;
export default bookingsSlice.reducer;
