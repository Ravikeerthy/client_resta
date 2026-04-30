import { Box, Button, Container, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import MainNavBar from "../../components/layout/MainNavBar";

const CartPage = () => {
 const {
  items,
  increaseQty,
  decreaseQty,
  removeFromCart,
  subtotal,
  tax,
  
} = useCart();
  const navigate = useNavigate();

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <MainNavBar />
      <Container sx={{ py: 5 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>
          My Cart
        </Typography>

        {items.length === 0 ? (
          <Typography>Your cart is empty.</Typography>
        ) : (
          <>
            {items.map((item) => (
              <Box
                key={item._id}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 2,
                  p: 2,
                  borderRadius: 3,
                  bgcolor: "white",
                  boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
                }}
              >
                <Box>
                  <Typography sx={{ fontWeight: 700 }}>
                    {item.name}
                  </Typography>
                  <Typography>₹ {item.price}</Typography>
                </Box>

                <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                  <Button onClick={() => decreaseQuantity(item._id)}>-</Button>
                  <Typography>{item.quantity}</Typography>
                  <Button onClick={() => increaseQuantity(item._id)}>+</Button>
                  <Button color="error" onClick={() => removeFromCart(item._id)}>
                    Remove
                  </Button>
                </Box>
              </Box>
            ))}

            <Typography variant="h5" sx={{ fontWeight: 800, mt: 3 }}>
              Total: ₹ {total}
            </Typography>

            <Button
              variant="contained"
              sx={{ mt: 3 }}
              onClick={() => navigate("/checkout")}
            >
              Proceed to Payment
            </Button>
          </>
        )}
      </Container>
    </>
  );
};

export default CartPage;