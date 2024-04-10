// import { createContext, useReducer } from "react";

// export const PageContext = createContext()

// export const PageReducer = (state, action) =>{
//     switch(action.type){
//         case 'Home':
//             return {
//                 page: '/'
//             }
//         case 'Admin':
//             return{
//                 page: '/admin'
//             }
//         default:
//             return state
//     }
// }
// export const PageContextProvider = ({children}) =>{
//     const [state, dispatchPage] = useReducer(PageReducer, {
//         page:null
//     })
//     return (
//         <PageContext.Provider value={{...state, dispatchPage}}>
//             {children}
//         </PageContext.Provider>
//     )
// }