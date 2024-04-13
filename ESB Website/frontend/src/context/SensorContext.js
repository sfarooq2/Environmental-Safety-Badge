import { createContext, useReducer } from "react";

export const SensorContext = createContext()

export const sensorsReducer = (state, action) =>{
    switch(action.type){
        case 'SET_SENSORS':
            return {
                sensors: action.payload
            }
    }
}

export const SensorContextProvider = ({children}) =>{
    const [state, dispatch] = useReducer(sensorsReducer, {
        sensors: null
    })



    return (
        <SensorContext.Provider>
            {children}
        </SensorContext.Provider>
    )
}