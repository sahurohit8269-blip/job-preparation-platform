//This is hook layer

import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout, getMe } from "../services/auth.api";


export const useAuth = () => {

    const context = useContext(AuthContext)//useContext() is a React Hook used to access data from a Context. AuthContext is a context object. useContext(AuthContext) gets the current values stored in that context
    const { user, setUser, loading, setLoading } = context   //destructuring

    const handleLogin = async ({ email, password }) => {
        setLoading(true)
        try {
            const data = await login({ email, password })
            setUser(data.user)
        } catch (err) {

        } finally {
            setLoading(false)
        }
    }

    const handleRegister = async ({ username, email, password }) => {
        setLoading(true)
        try {
            const data = await register({ username, email, password })
            setUser(data.user)
        } catch (err) {

        } finally {
            setLoading(false)
        }
    }

    const handleLogout = async () => {
        setLoading(true)
        try {
            const data = await logout()
            setUser(null)
        } catch (err) {

        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {

        const getAndSetUser = async () => {
            try {

                const data = await getMe()  //getme is an api(component)
                setUser(data.user)
            } catch (err) { 
                
            } finally {
                setLoading(false)
            }
        }

        getAndSetUser()

    }, [])
    
    return { user, loading, handleRegister, handleLogin, handleLogout }
}