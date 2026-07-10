export const formatDate = (dateStr)=>{
    const date = new Date(dateStr);

    if(isNaN(date.getTime())){
        return "Invalid Date"
    }

    return date.toLocaleDateString("en-US",{
        year:"numeric",
        day:"numeric",
        month:"short",
        hour:"2-digit",
        minute:"2-digit",
        hour12:true
    })
}