const ReducerData = (state, action) => {
  switch(action.type){
    case "FETCH_CARS":
      return{
        ...state,
        cars: action.payload
      }
    default:
      return state
  }
}
export default ReducerData