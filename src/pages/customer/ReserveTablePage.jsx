import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import MainNavBar from "../../components/layout/MainNavBar";
import { createReservation } from "../../api/reservationApi";

const ReserveTablePage = () => {
  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    guests: "",
    date: "",
    time: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.customerName || !formData.phone || !formData.guests || !formData.date || !formData.time) {
      setError("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");

      await createReservation({
        customerName: formData.customerName,
        phone: formData.phone,
        guests: Number(formData.guests),
        date: formData.date,
        time: formData.time,
        notes: formData.notes,
      });

      setMessage("Reservation request submitted successfully. Admin will confirm it.");
      setFormData({
        customerName: "",
        phone: "",
        guests: "",
        date: "",
        time: "",
        notes: "",
      });
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to reserve table");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <MainNavBar />

      <Container maxWidth="sm" sx={{ py: 6 }}>
        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: 4,
            boxShadow: "0 12px 35px rgba(0,0,0,0.08)",
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
            Reserve a Table
          </Typography>

          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Send a table reservation request. We will confirm your booking soon.
          </Typography>

          {message && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {message}
            </Alert>
          )}

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <TextField
                label="Customer Name"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                fullWidth
              />

              <TextField
                label="Phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                fullWidth
              />

              <TextField
                select
                label="Number of Guests"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                fullWidth
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <MenuItem key={num} value={num}>
                    {num}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                type="date"
                label="Date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
                fullWidth
              />

              <TextField
                type="time"
                label="Time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
                fullWidth
              />

              <TextField
                label="Notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                multiline
                rows={3}
                fullWidth
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Reserve Table"}
              </Button>
            </Stack>
          </Box>
        </Paper>
      </Container>
    </>
  );
};

export default ReserveTablePage;