import { useEffect, useState } from "react"

function useFetch(api) {
    let [data, setData] = useState(null)
    let [load, setLoad] = useState(false)

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoad(true)
                const res = await fetch(api)
                const data = await res.json()
                setData(data)
                setLoad(false)
            } catch (err) {
                console.log("Nimadur hato");
                setLoad(false)
            }
        }
        fetchData()
    }, [api])
    return { data, load }
}

export { useFetch }
