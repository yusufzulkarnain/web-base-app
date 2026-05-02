import React from "react";
import Container from "react-bootstrap/Container";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
function Home() {
  // const [loadingData, setLoadingData] = React.useState(false);
  // const [data, setData] = React.useState({});
  const currentMonth = new Date().getMonth();
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const chartData = monthNames.slice(0, currentMonth + 1).map((month) => ({
    name: month,
    Item: Math.floor(Math.random() * 300) + 50,
  }));

  return (
    <div>
      <div className="overflow-x-auto">
        <Container fluid>
          <div style={{ width: "100%", height: "250px" }}>
            <ResponsiveContainer>
              <BarChart
                data={chartData}
                margin={{ top: 20, right: 20, bottom: 10, left: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="Item" fill="#007bff" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Container>
      </div>
    </div>
  );
}

export default Home;
