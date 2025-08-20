import React from "react";
import { useSelector } from "react-redux";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale } from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale);

const FeedbackChart = () => {
  const feedbacks = useSelector((state) => state.feedbacks);

  const ratings = [1, 2, 3, 4, 5];
  const ratingCounts = ratings.map((r) =>
    feedbacks.filter((fb) => fb.rating === r).length
  );

  const data = {
    labels: ratings,
    datasets: [
      {
        label: "Feedback Ratings",
        data: ratingCounts,
        backgroundColor: "rgba(75, 192, 192, 0.6)",
      },
    ],
  };

  return (
    <div style={{ width: "500px", margin: "20px auto" }}>
      <h2>Ratings Overview</h2>
      <Bar data={data} />
    </div>
  );
};

export default FeedbackChart;
