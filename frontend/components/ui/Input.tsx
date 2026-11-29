import { InputProps } from "../../lib/types/ui.types"
export const Input=({name,value,onChange,type="text",onBlur,onFocus}:InputProps)=>{
    const inputBaseClasses="border border-slate-700 bg-black px-3 py-2 rounded-md focus:outline-none  focus:border-teal-300 mb-2 text-white placeholder:text-slate-600";
    const labelBaseClasses ="text-slate-300 text-md font-medium mb-1 tracking-wide";
    return(
        <div className="flex flex-col mb-4">
            <label htmlFor={name} className={labelBaseClasses}>
                {name}
            </label>
            <input type={type} name={name} id={name} value={value} onChange={onChange}  className={inputBaseClasses} placeholder={`Enter ${name}`} autoComplete="off" onFocus={onFocus} onBlur={onBlur} />
        </div>
    )
}