

const getVerificationToken = (byte = 32)=>{
  return Math.floor(100000 + (Math.random()*900000)).toString();
}


export default getVerificationToken;