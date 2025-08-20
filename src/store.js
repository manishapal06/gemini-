import { createStore } from "redux";

// Initial State
const initialState = {
  feedbacks: []
};

// Reducer
function feedbackReducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_FEEDBACK":
      return { ...state, feedbacks: [...state.feedbacks, action.payload] };

    case "SET_FEEDBACKS":
      return { ...state, feedbacks: action.payload };

    default:
      return state;
  }
}

// Store
const store = createStore(feedbackReducer);

export default store;
