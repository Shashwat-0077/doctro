import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  image: string;
  price: string;
}

interface AppointmentState {
  doctor: Doctor | null;
  consultationType: string | null; // 'phone', 'video', 'chat'
  consultationPrice: string | null;
  date: string | null;
  time: string | null;
  concern: string;
  severity: number; // 0: Mild, 1: Moderate, 2: Severe
  durationValue: string;
  durationUnit: string;
  gender: string | null;
  age: string | null;
  height: string | null;
  weight: string | null;
}

const initialState: AppointmentState = {
  doctor: null,
  consultationType: null,
  consultationPrice: null,
  date: null,
  time: null,
  concern: '',
  severity: 1, // Default Moderate
  durationValue: '1',
  durationUnit: 'Days',
  gender: null,
  age: null,
  height: null,
  weight: null,
};

const appointmentSlice = createSlice({
  name: 'appointment',
  initialState,
  reducers: {
    setDoctor: (state, action: PayloadAction<Doctor>) => {
      state.doctor = action.payload;
    },
    setConsultationType: (state, action: PayloadAction<{ type: string; price: string }>) => {
      state.consultationType = action.payload.type;
      state.consultationPrice = action.payload.price;
    },
    setDate: (state, action: PayloadAction<string>) => {
      state.date = action.payload;
    },
    setTime: (state, action: PayloadAction<string>) => {
      state.time = action.payload;
    },
    setConcernDetails: (state, action: PayloadAction<{ concern: string; severity: number; durationValue: string; durationUnit: string }>) => {
      state.concern = action.payload.concern;
      state.severity = action.payload.severity;
      state.durationValue = action.payload.durationValue;
      state.durationUnit = action.payload.durationUnit;
    },
    setBasicInfo: (state, action: PayloadAction<{ gender: string; age: string; height: string; weight: string }>) => {
      state.gender = action.payload.gender;
      state.age = action.payload.age;
      state.height = action.payload.height;
      state.weight = action.payload.weight;
    },
    resetAppointment: () => initialState,
  },
});

export const { setDoctor, setConsultationType, setDate, setTime, setConcernDetails, setBasicInfo, resetAppointment } = appointmentSlice.actions;
export default appointmentSlice.reducer;
