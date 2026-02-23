import { useState } from "react";
import {
  Container,
  Card,
  CardHeader,
  CardContent,
  CardMedia,
  CardActions,
  Typography,
  Button,
  Collapse,
  Box,
  Paper,
  IconButton,
  CssBaseline,
  createTheme,
  ThemeProvider,
  Fade,
} from "@mui/material";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import NavigateBeforeIcon from "@mui/icons-material/NavigateBefore";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { epicMusicalCharacters } from "./data";


import "@fontsource/cinzel";

export default function App() {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const next = () => {
    if (index < epicMusicalCharacters.length - 1) setIndex(index + 1);
    else setIndex(0);
    setExpanded(false);
  };

  const prev = () => {
    if (index > 0) setIndex(index - 1);
    else setIndex(epicMusicalCharacters.length - 1);
    setExpanded(false);
  };

  const character = epicMusicalCharacters[index];

  const theme = createTheme({
    typography: {
      fontFamily: "'Cinzel', serif",
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Box
        minHeight="100vh"
        display="flex"
        alignItems="center"
        justifyContent="center"
        sx={{
          background: `
            radial-gradient(circle at 20% 15%, rgba(139, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0) 55%),
            radial-gradient(circle at 80% 85%, rgba(139, 0, 0, 0.34) 0%, hsla(0, 0%, 0%, 0.00) 60%),
            radial-gradient(circle at 50% 50%, #040b1a 0%, #05060f 70%, #070b2b 100%)
          `,
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
          backgroundSize: "cover",
          color: "#fff",
        }}
      >
        <Container maxWidth="md" sx={{ py: { xs: 3, md: 6 } }}>

          <Box textAlign="center" mb={4}>
            <Typography
              variant="h3"
              fontWeight={800}
              sx={{
                letterSpacing: 1,
                color: "#e0dede",
                textShadow: "0 0 15px rgba(44, 10, 10, 0.6)"
              }}
            >
              Epic The Musical Personalities
            </Typography>

            <Paper
              elevation={3}
              sx={{
                mt: 3,
                p: 3,
                borderRadius: 3,
                backgroundColor: "rgba(0, 0, 0, 0.53)",
                color: "#bebbbc",
                border: "1px solid rgba(255, 255, 255, 0.10)",
                backdropFilter: "blur(8px)"
              }}
            >
              <Typography variant="h5">Graciella Pastoral</Typography>
              <Typography variant="h5">C-PEITEL3</Typography>
              <Typography variant="h5">IT-3A</Typography>
            </Paper>
          </Box>

          <Card
            sx={{
              borderRadius: 4,
              overflow: "hidden",
              backgroundColor: "rgba(0, 0, 0, 0.49)",
              border: "1px solid rgba(255,255,255,0.08)",
              boxShadow: "0 20px 70px rgba(0, 0, 0, 0.6)",
              transition: "transform 0.3s ease",
              "&:hover": {
                transform: "scale(1.01)"
              }
            }}
          >
            <CardHeader
              title={character.name}
              subheader={`${index + 1} of ${epicMusicalCharacters.length}`}
              sx={{
                color: "#fff",
                "& .MuiCardHeader-subheader": {
                  color: "rgba(255,255,255,0.7)"
                }
              }}
            />

            <Box sx={{ position: "relative", height: { xs: 381, md: 400 }, overflow: "hidden" }}>
              <CardMedia
                component="img"
                image={character.url}
                alt={character.alt}
                sx={{
                  height: "100%",
                  width: "100%",
                  objectFit: "cover",
                  objectPosition: "center 25%"
                }}
              />

              <Box
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  background:
                    "linear-gradient(to bottom, rgba(65, 8, 8, 0), rgb(10, 9, 12))",
                  pointerEvents: "none"
                }}
              />
            </Box>

            <CardActions sx={{ display: "flex", justifyContent: "space-between", px: 3, py: 2 }}>

              <Box>
                <IconButton
                  onClick={prev}
                  sx={{
                    color: "#fff",
                    backgroundColor: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    backdropFilter: "blur(6px)",
                    transition: "all 0.3s ease",
                    mx: 0.5,
                    width: 48,
                    height: 48,
                    "&:hover": {
                      backgroundColor: "rgba(139,0,0,0.4)",
                      boxShadow: "0 0 20px rgba(139,0,0,0.8)",
                      transform: "scale(1.1)"
                    }
                  }}
                >
                  <NavigateBeforeIcon />
                </IconButton>

                <IconButton
                  onClick={next}
                  sx={{
                    color: "#fff",
                    backgroundColor: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    backdropFilter: "blur(6px)",
                    transition: "all 0.3s ease",
                    mx: 0.5,
                    width: 48,
                    height: 48,
                    "&:hover": {
                      backgroundColor: "rgba(139,0,0,0.4)",
                      boxShadow: "0 0 20px rgba(139,0,0,0.8)",
                      transform: "scale(1.1)"
                    }
                  }}
                >
                  <NavigateNextIcon />
                </IconButton>
              </Box>

              <Button
                endIcon={<ExpandMoreIcon />}
                onClick={() => setExpanded(!expanded)}
                sx={{
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.2)",
                  px: 3,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: "rgba(139,0,0,0.35)",
                    boxShadow: "0 0 15px rgba(139,0,0,0.6)"
                  }
                }}
              >
                {expanded ? "Read Less" : "Read More"}
              </Button>
            </CardActions>

            <Collapse in={expanded}>
              <CardContent>
                <Typography
                  variant="body1"
                  sx={{
                    whiteSpace: "pre-line",
                    color: "#eaf2ff",
                    lineHeight: 1.7
                  }}
                >
                  {character.description}
                </Typography>
              </CardContent>
            </Collapse>
          </Card>

        </Container>
      </Box>
    </ThemeProvider>
  );
}