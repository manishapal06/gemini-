import React from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import FeedbackChart from "./components/FeedbackChart";

const App = () => {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Feedback System</h1>
      <FeedbackForm />
      <FeedbackList />
      <FeedbackChart />
    </div>
  );
};

export default App;
