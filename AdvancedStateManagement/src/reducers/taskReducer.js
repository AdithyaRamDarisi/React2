export const initialTaskState = {
  tasks: [
    {
      id: 1,
      title: "Learn React Context API",
      completed: true
    },
    {
      id: 2,
      title: "Practice useReducer",
      completed: false
    },
    {
      id: 3,
      title: "Learn Redux Toolkit",
      completed: false
    }
  ]
};

export function taskReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return {
        ...state,
        tasks: [
          ...state.tasks,
          {
            id: Date.now(),
            title: action.payload,
            completed: false
          }
        ]
      };

    case "TOGGLE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload
            ? { ...task, completed: !task.completed }
            : task
        )
      };

    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter(
          (task) => task.id !== action.payload
        )
      };

    case "CLEAR_TASKS":
      return {
        ...state,
        tasks: []
      };

    default:
      return state;
  }
}