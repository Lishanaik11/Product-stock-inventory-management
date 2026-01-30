import { Grid, Card, CardContent, Typography } from "@mui/material";

export default function DashboardCards({ products }) {
  const total = products.length;
  const inStock = products.filter(p => p.quantity > 10).length;
  const lowStock = products.filter(p => p.quantity > 0 && p.quantity <= 10).length;
  const outStock = products.filter(p => p.quantity === 0).length;

  const data = [
    { label: "Total Products", value: total, bgStart: "#1E3C72", bgEnd: "#2A5298" },
    { label: "In Stock", value: inStock, bgStart: "#56ab2f", bgEnd: "#a8e063" },
    { label: "Low Stock", value: lowStock, bgStart: "#f7971e", bgEnd: "#ffd200" },
    { label: "Out of Stock", value: outStock, bgStart: "#e53935", bgEnd: "#e35d5b" },
  ];

  return (
    <Grid container spacing={2} mb={3}>
      {data.map((item, i) => (
        <Grid item xs={12} sm={6} md={3} key={i}>
          <Card
            sx={{
              background: `linear-gradient(135deg, ${item.bgStart}, ${item.bgEnd})`,
              color: "#fff",
              borderRadius: 2,
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
              transition: "transform 0.2s",
              "&:hover": { transform: "scale(1.05)" },
            }}
          >
            <CardContent>
              <Typography variant="h6">{item.label}</Typography>
              <Typography variant="h4">{item.value}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
