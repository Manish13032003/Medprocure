import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { loginUser, registerUser, registerSupplierUser } from "@/services/authService";
const storedUser = localStorage.getItem("medprocure_user");
let storedToken = localStorage.getItem("medprocure_token");
const parseStoredUser = () => {
  if (!storedUser) return null;
  try {
    return JSON.parse(storedUser);
  } catch {
    localStorage.removeItem("medprocure_user");
    localStorage.removeItem("medprocure_token");
    storedToken = null;
    return null;
  }
};
const initialState = {
  token: storedToken,
  user: parseStoredUser(),
  status: "idle",
  error: null
};
const login = createAsyncThunk(
  "auth/login",
  async (payload, thunkAPI) => {
    try {
      return await loginUser(payload);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message || "Login failed");
    }
  }
);
const register = createAsyncThunk(
  "auth/register",
  async (payload, thunkAPI) => {
    try {
      return await registerUser(payload);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message || "Registration failed");
    }
  }
);
const registerSupplier = createAsyncThunk(
  "auth/registerSupplier",
  async (payload, thunkAPI) => {
    try {
      return await registerSupplierUser(payload);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message || "Supplier registration failed");
    }
  }
);
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.token = null;
      state.user = null;
      state.status = "idle";
      state.error = null;
      localStorage.removeItem("medprocure_token");
      localStorage.removeItem("medprocure_user");
    }
  },
  extraReducers: (builder) => {
    builder.addCase(login.pending, (state) => {
      state.status = "loading";
      state.error = null;
    }).addCase(login.fulfilled, (state, action) => {
      state.status = "succeeded";
      state.token = action.payload.accessToken;
      state.user = {
        userId: action.payload.userId,
        fullName: action.payload.fullName,
        email: action.payload.email,
        role: action.payload.role,
        verificationStatus: action.payload.verificationStatus || null,
        status: action.payload.status || null
      };
      localStorage.setItem("medprocure_token", action.payload.accessToken);
      localStorage.setItem("medprocure_user", JSON.stringify(state.user));
    }).addCase(login.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.payload;
    }).addCase(register.pending, (state) => {
      state.status = "loading";
      state.error = null;
    }).addCase(register.fulfilled, (state, action) => {
      state.status = "succeeded";
      state.token = action.payload.accessToken;
      state.user = {
        userId: action.payload.userId,
        fullName: action.payload.fullName,
        email: action.payload.email,
        role: action.payload.role,
        verificationStatus: action.payload.verificationStatus || null,
        status: action.payload.status || null
      };
      localStorage.setItem("medprocure_token", action.payload.accessToken);
      localStorage.setItem("medprocure_user", JSON.stringify(state.user));
    }).addCase(register.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.payload;
    }).addCase(registerSupplier.pending, (state) => {
      state.status = "loading";
      state.error = null;
    }).addCase(registerSupplier.fulfilled, (state, action) => {
      state.status = "succeeded";
      state.token = action.payload.accessToken;
      state.user = {
        userId: action.payload.userId,
        fullName: action.payload.fullName,
        email: action.payload.email,
        role: action.payload.role,
        verificationStatus: action.payload.verificationStatus || null,
        status: action.payload.status || null
      };
      localStorage.setItem("medprocure_token", action.payload.accessToken);
      localStorage.setItem("medprocure_user", JSON.stringify(state.user));
    }).addCase(registerSupplier.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.payload;
    });
  }
});
const { logout } = authSlice.actions;
var stdin_default = authSlice.reducer;
export {
  stdin_default as default,
  login,
  logout,
  register,
  registerSupplier
};
