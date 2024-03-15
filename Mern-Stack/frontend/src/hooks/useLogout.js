import { useAuthContext } from "./useAuthContext"
import { useWorkoutsContext } from "./useWorkoutContext"
export const useLogout = () =>{

    const {dispatch} = useAuthContext()
    const {dispatch: workoutsdispatch} = useWorkoutsContext()
    const logout = () => {
        // remove user for storage
        localStorage.removeItem('user')
        
        //dispatch logout action
        dispatch({type: 'LOGOUT'})
        workoutsdispatch({type: 'SET_WORKOUTS', payload: null})
    }
    return {logout}
}