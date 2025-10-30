import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Avatar,
  Typography,
  Button,
  Box,
  Link,
} from "@mui/material";

export default function UserCards() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then(setUsers);
  }, []);

  return (
    <Box
      sx={{
        background: "#f7f7f7",
        minHeight: "100vh",
        py: 4,
        display: "flex",
        flexWrap: "wrap",
        gap: 4,
        justifyContent: "center",
      }}
    >
      {users.map((user) => (
        <Card
          key={user.id}
          sx={{
            width: 320,
            borderRadius: 2,
            boxShadow: 3,
            minHeight: 350,
            display: "flex",
            flexDirection: "column",
            alignItems: "start",
            px: 3,
            py: 2,
            mt: 2,
          }}
        >
          <CardHeader
            avatar={
              <Avatar
                sx={{
                  bgcolor: "#3498db",
                  width: 52,
                  height: 52,
                  fontSize: "2rem",
                }}
              >
                {user.name[0]}
              </Avatar>
            }
            title={<Typography variant="h6">{user.name}</Typography>}
            subheader={
              <Typography sx={{ color: "#888" }}>@{user.username}</Typography>
            }
          />
          <CardContent sx={{ pt: 0 }}>
            <Box sx={{ mb: 1 }}>
              <Typography component="span">Email:&nbsp;</Typography>
              <Link href={`mailto:${user.email}`} underline="hover">
                {user.email}
              </Link>
            </Box>
            <Box sx={{ mb: 1 }}>
              <Typography component="span">Phone:&nbsp;</Typography>
              <Typography component="span">{user.phone}</Typography>
            </Box>
            <Box sx={{ mb: 2 }}>
              <Typography component="span">Website:&nbsp;</Typography>
              <Link
                href={`http://${user.website}`}
                target="_blank"
                underline="hover"
              >
                {user.website}
              </Link>
            </Box>
            <Typography variant="subtitle2" sx={{ mt: 2, fontWeight: 700 }}>
              Company
            </Typography>
            <Typography>{user.company.name}</Typography>
            <Typography sx={{ color: "#888", fontSize: "0.95rem" }}>
              {user.company.catchPhrase}
            </Typography>
            <Typography variant="subtitle2" sx={{ mt: 2, fontWeight: 700 }}>
              Address
            </Typography>
            <Typography>
              {user.address.suite}, {user.address.street}, {user.address.city}
            </Typography>
            <Typography sx={{ color: "#888", fontSize: "0.95rem" }}>
              {user.address.zipcode}
            </Typography>
          </CardContent>
          <Box sx={{ mt: 2 }}>
            <Button
              href={`http://${user.website}`}
              size="small"
              target="_blank"
            >
              VISIT WEBSITE
            </Button>
            <Button href={`mailto:${user.email}`} size="small">
              EMAIL
            </Button>
          </Box>
        </Card>
      ))}
    </Box>
  );
}
