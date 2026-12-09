export const initialTaskState = {
  tasks: [
    {
      id: 1,
      title: "Complete React Revision",
      completed: true,
    },
    {
      id: 2,
      title: "Learn Redux Toolkit",
      completed: false,
    },
    {
      id: 3,
      title: "Build Advanced Dashboard",
      completed: false,
    },
  ],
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
            completed: false,
          },
        ],
      };

    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter(
          (task) => task.id !== action.payload
        ),
      };

    case "TOGGLE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload
            ? { ...task, completed: !task.completed }
            : task
        ),
      };

    case "CLEAR_TASKS":
      return {
        ...state,
        tasks: [],
      };

    default:
      return state;
  }
}