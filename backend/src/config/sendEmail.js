import { Resend } from "resend";
import { configDotenv } from "dotenv";

configDotenv();

const resendKey = process.env.RESEND_API_KEY;
 

const resend = new Resend("re_L8ktdkWK_7eDB4Yt48pym32FvTfQ7JWMW");

async function sendMail({subject,html,email}){
    try{
      
       const {data,error}  = await resend.emails.send({
        from:"Auth <onboarding@resend.dev>",
        to:email,
        subject,
        html
       }) 

      if (error) {
        console.error('❌ Resend Delivery Error:', error.message);
        return { success: false, error: error.message };
     }

    console.log('✅ Email delivered safely to your inbox! ID:', data.id);

    }catch(err){
          console.error('❌ Resend SDK Crash:', error);
    }
}

export default sendMail;