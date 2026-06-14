export const initialState = {
  state: 'idle',
  editText: '',
};

export function taskItemReducer(state, action) {
  switch (action.type) {
    case 'START_EDIT':
      return { state: 'editing', editText: action.payload };
    case 'CHANGE_TEXT':
      return { ...state, editText: action.payload };
    case 'SAVE':
      return { ...state, state: 'saving' };
    case 'CANCEL':
      return initialState;
    default:
      return state;
  }
}
