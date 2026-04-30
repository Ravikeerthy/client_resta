import { useEffect, useState } from "react";
import {
  Alert,
  Chip,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import MainNavBar from "../../components/layout/MainNavBar";
import { getMyReservations } from "../../api/reservationApi";

const MyReservationsPage = () => {
  const [reservations, setReservations] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const res = await getMyReservations();
        setReservations(res.data.reservations || []);
      } catch (err) {
        console.error("Failed to fetch reservations:", err);
        setError("Failed to load reservations");
      }
    };

    fetchReservations();
  }, []);

  return (
    <>
      <MainNavBar />

      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Typography variant="overline" color="primary" sx={{ fontWeight: 700 }}>
          MY RESERVATIONS
        </Typography>

        <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>
          Table Reservation History
        </Typography>

        {error && <Alert severity="error">{error}</Alert>}

        {reservations.length === 0 && !error ? (
          <Typography color="text.secondary">
            No reservations found.
          </Typography>
        ) : (
          <Stack spacing={2}>
            {reservations.map((reservation) => (
              <Paper key={reservation._id} sx={{ p: 3, borderRadius: 4 }}>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>
                  {reservation.customerName}
                </Typography>

                <Typography>Phone: {reservation.phone}</Typography>
                <Typography>Guests: {reservation.guests}</Typography>
                <Typography>
                  Date: {reservation.date} | Time: {reservation.time}
                </Typography>

                {reservation.notes && (
                  <Typography>Notes: {reservation.notes}</Typography>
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
                  sx={{ mt: 2 }}
                />
              </Paper>
            ))}
          </Stack>
        )}
      </Container>
    </>
  );
};

export default MyReservationsPage;