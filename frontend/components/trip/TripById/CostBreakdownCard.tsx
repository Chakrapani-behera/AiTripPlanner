import { CostBreakdown } from "@/lib/types/trip.types"

const CostBreakdownCard=({costBreakdown}:{costBreakdown:CostBreakdown})=>{
    const {transport,stay,food,activities,total}=costBreakdown
    const items=[
        {name:'Transport',cost:transport},
        {name:'Stay',cost:stay},
        {name:'Food',cost:food},
        {name:'Activities',cost:activities},
        {name:"Total",cost:total}
    ]
    return(
        <div className="border rounded-lg p-4">
            <h2 className="font-semibold">Cost Breakdown</h2>
            <ul>
                {items.map((item,index)=>(
                    <li key={index}>
                        {item.name}:
                        ₹{item.cost}
                    </li>
                ))}
            </ul>

        </div>
    )
}

export default CostBreakdownCard