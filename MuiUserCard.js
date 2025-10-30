import { useState } from "react";
import {
  TextField,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  Chip,
  Box,
  Divider,
  Stack,
} from "@mui/material";
import userslist from "../jasondata/userslist";

const MuiUserCard = () => {
  const users = userslist();
  const [find, setFind] = useState("");

  return (
    <Box sx={{ p: 5 }}>
      {/* Search Bar */}
      <Box sx={{ display: "flex", justifyContent: "center", mb: 4 }}>
        <TextField
          type="text"
          label="Search"
          size="small"
          variant="outlined"
          placeholder="Search..."
          onChange={(e) => setFind(e.target.value.toLowerCase())}
        />
      </Box>

      {/* User Cards */}
      <Grid container spacing={3}>
        {users
          .filter((data) => data.user.name.toLowerCase().includes(find))
          .map((userData) => (
            <Grid item xs={12} sm={6} md={4} key={userData.user.id}>
              <Card
                sx={{
                  borderRadius: 3,
                  boxShadow: 3,
                  transition: "0.3s",
                  "&:hover": { boxShadow: 6, transform: "scale(1.02)" },
                }}
              >
                {/* Profile Image */}
                <CardMedia
                  component="img"
                  height="200"
                  image={userData.profileImage}
                  alt={userData.user.name}
                />

                <CardContent>
                  {/* User Info */}
                  <Typography variant="h6" fontWeight="bold" gutterBottom>
                    {userData.user.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Age: {userData.age}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    <strong>ID:</strong> {userData.user.id}
                  </Typography>

                  <Chip
                    label={userData.status}
                    color={userData.status === "active" ? "success" : "error"}
                    size="small"
                    sx={{ mt: 1 }}
                  />

                  {/* Hobbies */}
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      Hobbies:
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap">
                      {userData.hobbies.map((hobbie, idx) => (
                        <Chip
                          key={idx}
                          label={hobbie}
                          variant="outlined"
                          size="small"
                        />
                      ))}
                    </Stack>
                  </Box>

                  {/* Divider */}
                  <Divider sx={{ my: 2 }} />

                  {/* Posts */}
                  <Box>
                    <Typography variant="subtitle1" gutterBottom>
                      Posts
                    </Typography>
                    {userData.posts.map((post) => (
                      <Box
                        key={post.postId}
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          mb: 1,
                          p: 1,
                          borderRadius: 2,
                          bgcolor: "grey.100",
                        }}
                      >
                        <Typography
                          variant="body2"
                          sx={{ fontStyle: "italic" }}
                        >
                          "{post.title}"
                        </Typography>
                        <Typography variant="body2">⭐ {post.likes}</Typography>
                      </Box>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
      </Grid>
    </Box>
  );
};

export default MuiUserCard;
