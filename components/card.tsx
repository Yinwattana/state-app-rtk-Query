"use client"
import { decrement, increment } from "@/lip/features/counter/counterSlice";
import { useAppDispatch, useAppSelector } from "@/lip/hooks";
import { Button } from "./ui/button";


export default function Card(){
    
    const count = useAppSelector((state) => state.counter.value)

    const dispatch = useAppDispatch()
    return(
        <section>
            <h2>{count}</h2>
            <Button onClick={()=> dispatch(increment())}>Increase</Button>
            <Button onClick={()=> dispatch(decrement())}>Decrease</Button>
        </section>
    )
}