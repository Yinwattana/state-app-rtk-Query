"use client"
import { useAppSelector } from "@/lip/hooks";


export default function TextCard(){
    
    const count = useAppSelector((state) => state.counter.value);
    return(
        <h2>{count}</h2>
    )
}