import { createContext, useState } from "react"

export const ContentContext = createContext()

export const ContentProvider = ({children})=> {
    const [content, setContent] = useState(null)
    const [loading, setLoading] = useState(false)

    return (
        <ContentContext.Provider value={{content, setContent, loading, setLoading}}>
            {children}
        </ContentContext.Provider>
    )

}