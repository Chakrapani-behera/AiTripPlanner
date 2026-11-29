const calculateNoOfDays=(tripInput)=>{
    const msPerDay=1000*60*60*24;
    const days=Math.floor((tripInput.endDate.getTime()-tripInput.startDate.getTime())/msPerDay)+1;
    return days;
}   
export default calculateNoOfDays;