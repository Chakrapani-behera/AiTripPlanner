import {MessageProps} from "../../lib/types/ui.types"
export const SuccessMessage=({message}:MessageProps)=>{
    return( 
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded" role="alert">
            <strong className="font-bold">Success! </strong>
            <span className="block sm:inline">{message}</span>
        </div>
    )
}