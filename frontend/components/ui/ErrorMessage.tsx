import { MessageProps } from "@/lib/types/ui.types"
export const ErrorMessage=({message}:MessageProps)=>{
    return(
        <div className="bg-red-950 border border-red-800 text-red-300 px-4 py-3 rounded-lg" role="alert">
            <strong className="font-bold">Error! </strong>
            <span className="block sm:inline">{message}</span>
        </div>
    )
}