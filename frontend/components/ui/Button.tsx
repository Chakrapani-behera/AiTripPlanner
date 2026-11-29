import { ReactNode } from "react"
import { ButtonProps } from "../../lib/types/ui.types"
export const Button=({children,type="button",onClick,variants="primary",className="",disabled=false}:ButtonProps)=>{
    const baseClasses="py-2 px-4 focus:outline-none rounded-md font-medium transition duration-300";
    const variantClasses={
        primary:"bg-teal-300 text-black hover:bg-teal-400",
        secondary:"bg-gray-500 text-white hover:bg-gray-600"
    }
    return(
        <button type={type} onClick={onClick} className={`${baseClasses} ${variantClasses[variants]} ${className}`} disabled={disabled}>
            {children}
        </button>
    )
}