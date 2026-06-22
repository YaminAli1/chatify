import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";

function SignUpPage() {
  const [formData, setFormData] = useState({fullName:"", email:"", password:""})
  const {Signup,isSigningUp} = useAuthStore()

  const handleSubmit = (e) => {}

  return( <div className="w-full flex items-center justify-center p-4 bg-slate-900">
    <div className="realtive w-full max-w-6xl md:h-[800px] h-[650px]">

    </div>
  </div>);
}
export default SignUpPage;
