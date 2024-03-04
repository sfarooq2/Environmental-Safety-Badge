import { useState, useEffect } from "react"

const useFetch = (url) =>{
    const [data, setData] = useState(null)
    const [isPending, setPending] = useState(true)
    const [error, setError] = useState(null)
    useEffect(()=> { // Runs every render usually for fetching data or validation
        const abortCont = new AbortController()
        fetch(url, {signal: abortCont.signal})
        .then(res => {
            if(!res.ok){
                throw Error("could not fetch for that resource")
            }
            return res.json()
        })
        .then((data)=>{
            console.log(data)
            setData(data)
            setPending(false)
            setError(null)
        })
        .catch(err=>{
            if(err.name === "AbortError"){
                console.log('fetch aborted')
            }
            else{
                setPending(false)
                setError(err.message)
            }
        })
        console.log("use effect ran")
    return () => abortCont.abort()
    }, [url])

return {data, isPending, error}
}
export default useFetch