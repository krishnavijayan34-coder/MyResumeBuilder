import { Box, Typography, Button, Container } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #e3f2fd, #ffffff)",
        display: "flex",
        alignItems: "center"
      }}
    >
      <Container>
        
        <Box
          display="flex"
          flexDirection={{ xs: "column", md: "row" }}
          alignItems="center"
          justifyContent="space-between"
          gap={5}
        >

          {/* LEFT SIDE TEXT */}
          <Box flex={1}>

            <Typography variant="h3" fontWeight="bold" gutterBottom>
              Build Your Resume with Krishna 🚀
            </Typography>

            <Typography variant="h6" color="text.secondary" gutterBottom>
              “Your resume is your first impression — make it powerful, clean, and ATS-friendly.”
            </Typography>

            <Typography
              sx={{ mt: 2, color: "gray", fontStyle: "italic" }}
            >
              Get hired faster with smart resume design, built for modern job applications.
            </Typography>

            <Button
              variant="contained"
              size="large"
              sx={{ mt: 4, borderRadius: 2 }}
              onClick={() => navigate("/builder")}
            >
              Create Resume
            </Button>

          </Box>

          {/* RIGHT SIDE IMAGE */}
          <Box flex={1} textAlign="center">

            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Resume Illustration"
              style={{
                width: "100%",
                maxWidth: "350px",
                animation: "float 3s ease-in-out infinite"
              }}
            />

          </Box>

        </Box>

      </Container>

      {/* SIMPLE ANIMATION */}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
            100% { transform: translateY(0px); }
          }
        `}
      </style>
    </Box>
  );
}