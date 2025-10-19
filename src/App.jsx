import { useState } from "react"
import { useFetch } from "./hooks/useHooks"

export default function App() {
  let [api, setApi] = useState("https://dummyjson.com/products")
  let { data, load } = useFetch(api)

  console.log(data)

  return (
    <div>
      {load && <h1 className="text-center m-10 text-white"><span className="bg-blue-300 p-5 rounded-2xl text-2xl font-bold">Loading</span></h1>}
      <div className="flex flex-wrap items-center justify-center w-[100%] gap-5 my-5">
        {data && (
          data.products.map((p) => {
            return (
              <div key={p.id} className="bg-blue-300 text-white w-[350px] h-[530px] rounded-4xl overflow-hidden">
                <img className="w-[100%]" src={p.images} alt="" />
                <div className="flex flex-col justify-center gap-2 p-5">
                  <h1 className="text-center text-2xl font-bold">{p.title}</h1>
                  <p className="text-xl font-medium">Price: {p.price}$</p>
                  <p className="text-xl font-meduim">Discount Percentage:{p.discountPercentage}</p>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
