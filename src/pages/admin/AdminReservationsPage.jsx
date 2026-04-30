import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import MainNavBar from "../../components/layout/MainNavBar";
import {
  getAllReservations,
  updateReservationStatus,
} from "../../api/reservationApi";

const AdminReservationsPage = () => {
  const [reservations, setReservations] = useState([]);
  const [error, setError] = useState("");

  const fetchReservations = async () => {
    try {
      const res = await getAllReservations();
      setReservations(res.data.reservations || []);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to fetch reservations");
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateReservationStatus(id, { status });
      fetchReservations();
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to update reservation");
    }
  };

  return (
    <>
      <MainNavBar />

      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>
          Manage Reservations
        </Typography>

        {error && <Alert severity="error">{error}</Alert>}

        <Stack spacing={2} sx={{ mt: 3 }}>
          {reservations.map((reservation) => (
            <Paper
              key={reservation._id}
              sx={{
                p: 3,
                borderRadius: 4,
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              }}
            >
              <Stack
                direction={{ xs: "column", md: "row" }}
                justifyContent="space-between"
                spacing={2}
              >
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>
                    {reservation.customerName}
                  </Typography>

                  <Typography color="text.secondary">
                    Phone: {reservation.phone}
                  </Typography>

                  <Typography color="text.secondary">
                    Guests: {reservation.guests}
                  </Typography>

                  <Typography color="text.secondary">
                    Date: {reservation.date} | Time: {reservation.time}
                  </Typography>

                  {reservation.notes && (
                    <Typography color="text.secondary">
                      Notes: {reservation.notes}
                    </Typography>
                  )}

                  <Chip
                    label={reservation.status}
                    color={
                      reservation.status === "approved"
                        ? "success"
                        : reservation.status === "rejected"
                        ? "error"
                        : "warning"
                    }
                    sx={{ mt: 1 }}
                  />
                </Box>

                <Stack direction="row" spacing={1} alignItems="center">
                  <Button
                    variant="contained"
                    color="success"
                    disabled={reservation.status === "approved"}
                    onClick={() =>
                      handleStatusUpdate(reservation._id, "approved")
                    }
                  >
                    Approve
                  </Button>

                  <Button
                    variant="outlined"
                    color="error"
                    disabled={reservation.status === "rejected"}
                    onClick={() =>
                      handleStatusUpdate(reservation._id, "rejected")
                    }
                  >
                    Reject
                  </Button>
                </Stack>
              </Stack>
            </Paper>
          ))}
        </Stack>
      </Container>
    </>
  );
};

export default AdminReservationsPage;