import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

const FeedbackList = () => {
  const feedbacks = useSelector((state) => state.feedbacks);
  const dispatch = useDispatch();
  const BASE_URL = process.env.REACT_APP_BASE_URL;

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(BASE_URL);
      const data = await res.json();
      dispatch({ type: "SET_FEEDBACKS", payload: data });
    };
    fetchData();
  }, [dispatch, BASE_URL]);

  return (
    <div style={{ margin: "20px" }}>
      <h2>All Feedbacks</h2>
      {feedbacks.map((fb, index) => (
        <div key={index} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
          <p><b>{fb.name}</b> ({fb.rating}⭐)</p>
          <p>{fb.comment}</p>
        </div>
      ))}
    </div>
  );
};

export default FeedbackList;
