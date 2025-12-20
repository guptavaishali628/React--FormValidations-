import React, { useState } from 'react'

const FormValidations = () => {
    // converting three useState into one
    let [form, setform] = useState({
      myname:"",
      myemail:"",
      mynum:""
    })

    let [error, seterrror]=useState()

    // function for handleChange
    let handleChange=(e)=>{
      //spread operator:
      setform({ ...form, [e.target.name]: e.target.value})
    }


    // function handleSubmit 
    let handleSubmit=(e)=>{
        // stop the refresh of the page on submiting form
        e.preventDefault()
        
        //form validations:
        
        //---------------for name-------------------
        if(form.myname.trim()==""){
            seterrror("Name cannot be empty")
            return
        }
        
        //-----------------for email---------------
        if(form.myemail.trim()=="" || !(form.myemail.trim().includes('@gmail.com'))){
            seterrror("Invalid email")
            return
        }

        //---------------------for number------------
        if(form.mynum.trim()=="" || isNaN(form.mynum.trim())){
            seterrror("Invalid Number")
            return 
        }
        
        else{
            // alert("Form submitted Successfully")
 //--------------------------------local storage-------------------------------------------------           
             alert("Form submitted Successfully")
             //1--> localStorage.setItem(key,value)
             localStorage.setItem('Name',form.myname)
            //  localStorage.setItem('Name',JSON.stringify(form))
        }
        

    }

  return (
    <>
      <h1>Form Handling</h1>

      <form onSubmit={handleSubmit}>
        <p>{error}</p>
        Enter Name : <input type='text' name="myname" value={form.myname} onChange={handleChange}></input><br></br><br></br>
        Enter Email : <input type='text' name="myemail" value={form.myemail} onChange={handleChange}></input><br></br><br></br>
        Enter Number : <input type='text' name="mynum" value={form.mynum} onChange={handleChange}></input><br></br><br></br>
        <button type='submit'>Form Handle</button>


      </form>
    </>
  )
}

export default FormValidations
