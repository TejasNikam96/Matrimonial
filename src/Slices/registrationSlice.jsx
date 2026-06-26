// registrationSlice.jsx
// -----------------------------------------------------------------------------
// Redux Toolkit slice for the "Enroll Form" (Personal -> Horoscope -> Education
// -> Address -> Family -> Expectation). Holds the data for every step, the
// active step pointer, and the async submission lifecycle.
//
// Install:
//   npm install @reduxjs/toolkit react-redux
//
// Wire into your store:
//   import { configureStore } from '@reduxjs/toolkit';
//   import registrationReducer from './registrationSlice';
//
//   export const store = configureStore({
//     reducer: { registration: registrationReducer },
//   });
//
// Point this at your real API. Falls back to '/api' if no env var is set.
// -----------------------------------------------------------------------------

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || '/api';

export const TOTAL_STEPS = 6;

export const STEP_LABELS = [
  'Personal',
  'Horoscope',
  'Education',
  'Address',
  'Family',
  'Expectation',
];

const initialFormData = {
  personal: {
    firstName: '',
    middleName: '',
    lastName: '',
    dobDay: '',
    dobMonth: '',
    dobYear: '',
    subCaste: '',
    maritalStatus: '',
    heightFeet: '',
    heightInches: '',
    weight: '',
    bloodGroup: '',
    complexion: '',
    physicalDisability: 'No',
    disabilityDetails: '',
    diet: '',
    spectacles: 'No',
  },
  horoscope: {
    rashi: '',
    nakshatra: '',
    charan: '',
    gan: '',
    gotra: '',
    manglik: '',
    birthTime: '',
    birthPlace: '',
  },
  education: {
    highestEducation: '',
    fieldOfStudy: '',
    institution: '',
    occupation: '',
    employer: '',
    annualIncome: '',
  },
  address: {
    country: 'India',
    state: '',
    city: '',
    pincode: '',
    permanentAddress: '',
    currentAddress: '',
    sameAsPermanent: false,
  },
  family: {
    fatherName: '',
    fatherOccupation: '',
    motherName: '',
    motherOccupation: '',
    siblings: '',
    familyType: '',
    familyStatus: '',
  },
  expectation: {
    ageFrom: '',
    ageTo: '',
    heightFrom: '',
    heightTo: '',
    education: '',
    occupation: '',
    location: '',
    otherPreferences: '',
  },
};

const initialState = {
  step: 1,
  totalSteps: TOTAL_STEPS,
  formData: initialFormData,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  successMessage: null,
};

// ---------------------------------------------------------------------------
// Async thunk: POST the completed form to the backend.
// ---------------------------------------------------------------------------
export const submitRegistration = createAsyncThunk(
  'registration/submitRegistration',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_BASE_URL}/registration`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        return rejectWithValue(
          (errorBody && errorBody.message) ||
            `Submission failed (status ${response.status}). Please try again.`
        );
      }

      return await response.json();
    } catch (err) {
      return rejectWithValue(
        err.message || 'Network error. Please check your connection and try again.'
      );
    }
  }
);

const registrationSlice = createSlice({
  name: 'registration',
  initialState,
  reducers: {
    // Generic field updater used by every step.
    // dispatch(updateField({ section: 'personal', field: 'firstName', value }))
    updateField: (state, action) => {
      const { section, field, value } = action.payload;
      if (state.formData[section] && field in state.formData[section]) {
        state.formData[section][field] = value;
      }
    },
    nextStep: (state) => {
      if (state.step < state.totalSteps) state.step += 1;
    },
    prevStep: (state) => {
      if (state.step > 1) state.step -= 1;
    },
    goToStep: (state, action) => {
      const target = action.payload;
      if (target >= 1 && target <= state.totalSteps) state.step = target;
    },
    resetForm: (state) => {
      state.step = 1;
      state.formData = initialFormData;
      state.status = 'idle';
      state.error = null;
      state.successMessage = null;
    },
    clearSubmissionStatus: (state) => {
      state.status = 'idle';
      state.error = null;
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitRegistration.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(submitRegistration.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.successMessage =
          (action.payload && action.payload.message) ||
          'Your profile has been submitted successfully!';
      })
      .addCase(submitRegistration.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Something went wrong. Please try again.';
      });
  },
});

export const {
  updateField,
  nextStep,
  prevStep,
  goToStep,
  resetForm,
  clearSubmissionStatus,
} = registrationSlice.actions;

export default registrationSlice.reducer;