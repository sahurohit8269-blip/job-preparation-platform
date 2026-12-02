//This is state layer

import { createContext,useState } from "react";

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => { 

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    
    // useEffect(() => {
    
    //         const getAndSetUser = async () => {
    //             try {
    
    //                 const data = await getMe()  //getme is an api(component)
    //                 setUser(data.user)
    //             } catch (err) { 
                    
    //             } finally {
    //                 setLoading(false)
    //             }
    //         }
    
    //         getAndSetUser()
    
    //     }, [])

    return (
        <AuthContext.Provider value={{user,setUser,loading,setLoading}} >
            {children}
        </AuthContext.Provider>
    )

    
}