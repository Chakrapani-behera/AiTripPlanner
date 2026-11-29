const Warning=({warnings}:{warnings:string[]})=>{
    return(
        <div>
            {
                warnings.map((warning, index)=>(
                    <p key={index}>{warning}</p>
                ))
            }
        </div>
    )
}
export default Warning