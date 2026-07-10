import {create} from "zustand";
import api from "../utils/api.js";

const useAuthStore = create((set)=>({
    user:null,
    loading:false,
    error:null,
    isAuthenticated:false,
   isCheckingAuth:false,


   signup:async(fullname,email,password)=>{
       set({loading:true,error:null}); //make the loading true and reset the errors

       try{
           
         const response = await api.post("/signup",{fullname,email,password});

         set({user:response.data.user,isAuthenticated:true});

       }catch(err){
           set({error:err.response.data.message || "Failed to register",isAuthenticated:false})
           throw(err)
       }finally{
        set({loading:false})
       }
   },

   login: async(email,password )=>{
       set({loading:true,error:null}); //make the loading true and reset the errors

       try{
           
         const response = await api.post("/login",{email,password});

         set({user:response.data.user,loading:false,isAuthenticated:true});

       }catch(err){
           set({error:err.response.data.message || "Failed to login",loading:false,isAuthenticated:false})
           throw(err);
       }
   },

   logout:async()=>{
        set({loading:true,error:null}); //make the loading true and reset the errors

        try{

           await api.post('/logout');

           set({user:null,loading:false,isAuthenticated:false});
            
        }catch(err){
           set({error:err.response.data.message || "Failed to logout",loading:false})
        }
   },

   verifyEmail : async(code)=>{
        set({loading:true,error:null}); //make the loading true and reset the errors
        try{

           const res =  await api.post("/verify-email",{code});
            set({user:res.data.user,isAuthenticated:true})

        }catch(err){
           set({error:err.response.data.message || "Failed to verify email"})
           throw err
        }finally{
            set({loading:false})
        }
   },
   checkAuth : async()=>{
     set({isCheckingAuth:true,error:null});

      try{

        const res = await api.get("/check-auth");

        set({user:res.data.user,isAuthenticated:true});

      }catch(err){
        console.log(err)
         set({user:null,isAuthenticated:false,error:err.response.data.message || "Failed to check auth"});
         throw(err)
      }finally{
        set({isCheckingAuth:false})
      }
   } ,

   forgotPassword:async(email)=>{
        set({loading:true,error:null}); //make the loading true and reset the errors

        try{

          const res = await api.post("/forgot-password",{email});


        }catch(err){

          set({isAuthenticated:false,error:err.response.data.message || "Failed to send reset password mail"})
          throw(err);
        }finally{
          set({loading:false})
        }
   },
   resetPassword : async(token,password)=>{
    set({loading:true,error:null}); //make the loading true and reset the errors

    try{

      const res = await api.post(`/reset-password/${token}`,{password});


    }catch(err){
      set({error:err.response.data.message || "Failed to reset password",isAuthenticated:false})
      throw(err);
    }finally{
      set({loading:false})
    }
   }

   

}))


export default useAuthStore;