import { createContext } from "react"
import { useNavigate } from "react-router"

interface ApiContextType {
    apiFetch: (path: string, options?: RequestInit, json?: boolean) => Promise<void>
}

const defaultState: ApiContextType =
{
    apiFetch: async () => { }
}

export const ApiContext = createContext<ApiContextType>(defaultState)

export const ApiProvider = ({ children }: { children: React.ReactNode }) => {
    const navigate = useNavigate()

    const apiFetch = async (path: string, options?: RequestInit,json: boolean = true) => {
        try {
            const res = await fetch(`http://localhost:3000/api${path}`, options)
            if (res.status == 401)
            {
                navigate("/")
                throw new Error("Unauthorized")
            }
            if (!res.ok) {
                throw new Error(`Api error: ${res.status}`)
            }
            return json ? await res.json() : res;
        }
        catch(error)
        {
            console.error("api error: ",error)
            throw error
        }
    }

    return (
        <ApiContext.Provider value={{ apiFetch }}>
          {children}
        </ApiContext.Provider>
      );

}