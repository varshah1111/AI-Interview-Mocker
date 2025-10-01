// "use client"
// import React,{useState} from 'react'
// import {Button} from "/components/ui/button"
// import {
//     Dialog,
//     DialogContent,
//     DialogDescription,
//     DialogHeader,
//     DialogTitle,
//     DialogTrigger,
//   } from '@radix-ui/react-dialog'
  
  
// function AddNewInterview() {
//     const [openDialog,setOpenDialog]=useState(false)
//     return (
//         <div>
//             <div className='p-10 border rounded-lg bg-secondary hover:scale-105 hover:shadow-md cursor-pointer transition-all' onClick={()=>setOpenDialog(true)}>
//                 <h2 className='text-lg text-center'>+ Add New</h2>
//             </div>
//             <Dialog open={openDialog}>
//             <DialogContent>
//                 <DialogHeader>
//                 <DialogTitle>Are you absolutely sure?</DialogTitle>
//                 <DialogDescription>
//                     This action cannot be undone. This will permanently delete your account
//                     and remove your data from our servers.
//                     <div>
//                         <Button>Cancel</Button>
//                         <Button>Start Interview</Button>
//                     </div>
//                 </DialogDescription>
//                 </DialogHeader>
//             </DialogContent>
//             </Dialog>

//         </div>
//     )
// }

// export default AddNewInterview
// "use client"

// import React,{useState} from 'react'
// // import { Dialog } from '@radix-ui/react-dialog'
// // import { DialogContent } from '@radix-ui/react-dialog'
// // import { DialogDescription } from '@radix-ui/react-dialog'
// // import { DialogHeader} from '@radix-ui/react-dialog'
// // import { DialogTitle } from '@radix-ui/react-dialog'
// // import { DialogHeader } from '@/components/ui/dialog'
// import {Button} from "/components/ui/button"
// import {Input} from "/components/ui/input"
// import {Textarea} from "/components/ui/textarea"
// import {
//     Dialog,
//     DialogContent,
//     DialogDescription,
//     DialogHeader,
//     DialogTitle
//   } from "/components/ui/dialog"  
// import { chatSession } from '/utils/GeminiAIModal'
// import { LoaderCircle } from 'lucide-react'
// import { db } from '/utils/db'
// import { MockInterview } from '/utils/schema'
// import { v4 as uuidv4 } from 'uuid'
// import { useUser } from '@clerk/nextjs'
// import moment from 'moment'
// import { useRouter } from 'next/navigation'
// // import {Dialog} from "@/components/ui/dialog"
// // import {DialogContent} from "@/components/ui/dialog"
// // import {DialogDescription} from "@/components/ui/dialog.jsx"
// // import {DialogHeader} from "@/components/ui/dialog.jsx"
// // import {DialogTitle} from "@/components/ui/dialog.jsx"
  
  
// function AddNewInterview() {
//     const [openDialog, setOpenDialog] = useState(false);
//     const [jobPosition, setJobPosition] = useState();
//     const [jobDesc, setJobDesc] = useState();
//     const [jobExperience, setJobExperience] = useState();
//     const [loading,setLoading]=useState(false);
//     const [jsonResponse,setJsonResponse]=useState([]);
//     const router=useRouter();
//     const {user}=useUser();
//     const onSubmit = async(e) => {
//       setLoading(true)
//       e.preventDefault();
//       console.log(jobPosition, jobDesc, jobExperience);

//       const InputPrompt="JobPosition: "+jobPosition+", Job Description: "+jobDesc+" ,Years of Experience:"+jobExperience+", Depends on Job Position,Job Description and Yesrs of Experience give us "+process.env.NEXT_PUBLIC_INTERVIEW_QUESTION_COUNT+" Interview question along with Answer in JSON format, Give us question and answer field on JSON "

//       const result=await chatSession.sendMessage(InputPrompt);
//       const MockJsonRespose=(result.response.text()).replace('```json','').replace('```','')
//       console.log(JSON.parse(MockJsonRespose));
//       setJsonResponse(MockJsonRespose);

//       if(MockJsonRespose){
//       const resp=await db.insert(MockInterview)
//       .values({
//         mockId:uuidv4(),
//         jsonMockResp:MockJsonRespose,
//         jobPosition:jobPosition,
//         jobDesc:jobDesc,
//         jobExperience:jobExperience,
//         createdBy:user?.primaryEmailAddress?.emailAddress,
//         createdAt:moment().format('DD-MM-yyyy')
//       }).returning({mockId:MockInterview.mockId});

//       console.log("Inserted ID: ",resp)
//       if(resp)
//       {
//         setOpenDialog(false);
//         router.push('/dashboard/interview'+resp[0]?.mockId)
//       }
//     }
//     else{
//         console.log("ERROR");
//     }
//       setLoading(false);
//     };
  
//     return (
//       <div>
//         <div
//           className="p-10 border rounded-lg bg-secondary hover:scale-105 hover:shadow-md cursor-pointer transition-all"
//           onClick={() => setOpenDialog(true)}
//         >
//           <h2 className="text-lg text-center">+ Add New</h2>
//         </div>
//         <Dialog open={openDialog}>
//           <DialogContent className="max-w-2xl">
//             <DialogHeader >
//               <DialogTitle className="text-2xl" >
//                 Tell us about your job interviewing
//               </DialogTitle>
//             </DialogHeader>
//             {/* Place the form outside DialogDescription */}
//             <div>
//               <h2 className="text-lg mt-4">
//                 Add details about your job position/role, job description, and
//                 years of experience
//               </h2>
//               <form onSubmit={onSubmit} className="space-y-4">
//                 <div>
//                   <label>Job Role/Job Position</label>
//                   <Input
//                     placeholder="Ex. Full Stack Developer"
//                     required
//                     onChange={(event) => setJobPosition(event.target.value)}
//                   />
//                 </div>
//                 <div>
//                   <label>Job Description/Tech Stack (In short)</label>
//                   <Textarea
//                     placeholder="Ex. React, Angular, Node.js, SQL, etc."
//                     required
//                     onChange={(event) => setJobDesc(event.target.value)}
//                   />
//                 </div>
//                 <div>
//                   <label>Years of Experience</label>
//                   <Input
//                     placeholder="Ex. 5"
//                     type="number"
//                     max="50"
//                     required
//                     onChange={(event) => setJobExperience(event.target.value)}
//                   />
//                 </div>
//                 <div className="flex gap-5 justify-end">
//                   <Button type="button" variant="ghost" onClick={() => setOpenDialog(false)}>
//                     Cancel
//                   </Button>
//                   <Button type="submit" disabled={loading} >
//                     {loading?
//                     <>
//                     <LoaderCircle className='animate-spin' />'Generating From AI'
//                     </>:'Start Interview'
//                 }
//                     </Button>
//                 </div>
//               </form>
//             </div>
//           </DialogContent>
//         </Dialog>
//       </div>
//     );
//   }
  
//   export default AddNewInterview;
  

// "use client"

// import React, { useState } from 'react'
// import { Button } from "/components/ui/button"
// import { Input } from "/components/ui/input"
// import { Textarea } from "/components/ui/textarea"
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle
// } from "/components/ui/dialog"
// import { chatSession } from '/utils/GeminiAIModal'
// import { LoaderCircle } from 'lucide-react'
// import { db } from '/utils/db'
// import { MockInterview } from '/utils/schema'
// import { v4 as uuidv4 } from 'uuid'
// import { useUser } from '@clerk/nextjs'
// import moment from 'moment'
// import { useRouter } from 'next/navigation'

// function AddNewInterview() {
//   const [openDialog, setOpenDialog] = useState(false)
//   const [jobPosition, setJobPosition] = useState("")
//   const [jobDesc, setJobDesc] = useState("")
//   const [jobExperience, setJobExperience] = useState("")
//   const [loading, setLoading] = useState(false)
//   const [jsonResponse, setJsonResponse] = useState(null)
//   const [error, setError] = useState(null)
//   const router = useRouter()
//   const { user } = useUser()

//   // Helper to safely extract JSON from AI response
//   const parseAIResponse = (str) => {
//     try {
//       const cleaned = str.replace(/```json|```/g, '').trim()
//       // Try direct parse
//       return JSON.parse(cleaned)
//     } catch (err) {
//       console.warn("Failed direct JSON parse, attempting regex extraction...")
//       try {
//         const match = str.match(/\{[\s\S]*\}/) // Extract first {...} block
//         if (match) return JSON.parse(match[0])
//       } catch (err2) {
//         console.error("Failed to extract JSON:", err2)
//       }
//       return null
//     }
//   }

//   const onSubmit = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     setError(null)

//     const InputPrompt = `
// JobPosition: ${jobPosition}, 
// Job Description: ${jobDesc}, 
// Years of Experience: ${jobExperience}, 
// Depends on Job Position, Job Description, and Years of Experience. 
// Give ${process.env.NEXT_PUBLIC_INTERVIEW_QUESTION_COUNT} interview questions along with answers in valid JSON format. 
// Respond ONLY with JSON, containing "question" and "answer" fields.
// `

//     try {
//       const result = await chatSession.sendMessage(InputPrompt)
//       const rawText = result.response.text()
//       const parsedJSON = parseAIResponse(rawText)

//       if (!parsedJSON) {
//         setError("AI response could not be parsed as JSON.")
//         setJsonResponse(rawText)
//         setLoading(false)
//         return
//       }

//       console.log(parsedJSON)
//       setJsonResponse(parsedJSON)

//       // Insert into DB
//       const resp = await db.insert(MockInterview).values({
//         mockId: uuidv4(),
//         jsonMockResp: parsedJSON,
//         jobPosition,
//         jobDesc,
//         jobExperience,
//         createdBy: user?.primaryEmailAddress?.emailAddress,
//         createdAt: moment().format('DD-MM-yyyy')
//       }).returning({ mockId: MockInterview.mockId })

//       console.log("Inserted ID:", resp)

//       if (resp?.[0]?.mockId) {
//         setOpenDialog(false)
//         router.push('/dashboard/interview' + resp[0].mockId)
//       }

//     } catch (err) {
//       console.error("Error generating AI interview:", err)
//       setError("Failed to generate interview questions from AI.")
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div>
//       <div
//         className="p-10 border rounded-lg bg-secondary hover:scale-105 hover:shadow-md cursor-pointer transition-all"
//         onClick={() => setOpenDialog(true)}
//       >
//         <h2 className="text-lg text-center">+ Add New</h2>
//       </div>

//       <Dialog open={openDialog} onOpenChange={setOpenDialog}>
//         <DialogContent className="max-w-2xl">
//           <DialogHeader>
//             <DialogTitle className="text-2xl">Tell us about your job interview</DialogTitle>
//           </DialogHeader>

//           <div className="mt-4">
//             <h2 className="text-lg">Add details about your job position, description, and experience</h2>

//             <form onSubmit={onSubmit} className="space-y-4 mt-2">
//               <div>
//                 <label>Job Role/Job Position</label>
//                 <Input
//                   placeholder="Ex. Full Stack Developer"
//                   required
//                   value={jobPosition}
//                   onChange={(e) => setJobPosition(e.target.value)}
//                 />
//               </div>

//               <div>
//                 <label>Job Description/Tech Stack (In short)</label>
//                 <Textarea
//                   placeholder="Ex. React, Angular, Node.js, SQL, etc."
//                   required
//                   value={jobDesc}
//                   onChange={(e) => setJobDesc(e.target.value)}
//                 />
//               </div>

//               <div>
//                 <label>Years of Experience</label>
//                 <Input
//                   type="number"
//                   placeholder="Ex. 5"
//                   max="50"
//                   required
//                   value={jobExperience}
//                   onChange={(e) => setJobExperience(e.target.value)}
//                 />
//               </div>

//               {error && <p className="text-red-600">{error}</p>}

//               <div className="flex gap-5 justify-end mt-4">
//                 <Button type="button" variant="ghost" onClick={() => setOpenDialog(false)}>
//                   Cancel
//                 </Button>

//                 <Button type="submit" disabled={loading}>
//                   {loading ? (
//                     <>
//                       <LoaderCircle className="animate-spin mr-2" /> Generating from AI
//                     </>
//                   ) : (
//                     'Start Interview'
//                   )}
//                 </Button>
//               </div>
//             </form>
//           </div>
//         </DialogContent>
//       </Dialog>
//     </div>
//   )
// }

// export default AddNewInterview

"use client"

import React, { useState } from "react";
import { Button } from "/components/ui/button";
import { Input } from "/components/ui/input";
import { Textarea } from "/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "/components/ui/dialog";
import { chatSession } from "/utils/GeminiAIModal";
import { db } from "/utils/db";
import { MockInterview } from "/utils/schema";
import { v4 as uuidv4 } from "uuid";
import { useUser } from "@clerk/nextjs";
import moment from "moment";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";

function AddNewInterview() {
  const [openDialog, setOpenDialog] = useState(false);
  const [jobPosition, setJobPosition] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [jobExperience, setJobExperience] = useState("");
  const [loading, setLoading] = useState(false);
  const { user } = useUser();
  const router = useRouter();

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const inputPrompt = `JobPosition: ${jobPosition}, Job Description: ${jobDesc}, Years of Experience: ${jobExperience}, 
    Generate ${process.env.NEXT_PUBLIC_INTERVIEW_QUESTION_COUNT} interview questions with answers in valid JSON array format like [{"question":"...","answer":"..."}]`;

    try {
      const result = await chatSession.sendMessage(inputPrompt);
      let mockJsonResp = result.response.text().replace(/```json|```/g, "").trim();

      // Ensure proper JSON storage
      const parsedJSON = JSON.parse(mockJsonResp);

      const resp = await db.insert(MockInterview).values({
        mockId: uuidv4(),
        jsonMockResp: JSON.stringify(parsedJSON), // store clean JSON
        jobPosition,
        jobDesc,
        jobExperience,
        createdBy: user?.primaryEmailAddress?.emailAddress,
        createdAt: moment().format("DD-MM-yyyy"),
      }).returning({ mockId: MockInterview.mockId });

      setOpenDialog(false);
      router.push("/dashboard/interview/" + resp[0]?.mockId);
    } catch (err) {
      console.error("Error generating interview questions:", err);
    }

    setLoading(false);
  };

  return (
    <div>
      <div className="p-10 border rounded-lg bg-secondary hover:scale-105 hover:shadow-md cursor-pointer transition-all" onClick={() => setOpenDialog(true)}>
        <h2 className="text-lg text-center">+ Add New</h2>
      </div>

      <Dialog open={openDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">Add Job Details</DialogTitle>
          </DialogHeader>

          <form onSubmit={onSubmit} className="space-y-4 mt-4">
            <div>
              <label>Job Role/Position</label>
              <Input placeholder="Ex. Full Stack Developer" required onChange={(e) => setJobPosition(e.target.value)} />
            </div>

            <div>
              <label>Job Description / Tech Stack</label>
              <Textarea placeholder="Ex. React, Node.js, SQL..." required onChange={(e) => setJobDesc(e.target.value)} />
            </div>

            <div>
              <label>Years of Experience</label>
              <Input type="number" max="50" placeholder="Ex. 5" required onChange={(e) => setJobExperience(e.target.value)} />
            </div>

            <div className="flex gap-5 justify-end">
              <Button type="button" variant="ghost" onClick={() => setOpenDialog(false)}>Cancel</Button>
              <Button type="submit" disabled={loading}>
                {loading ? <><LoaderCircle className="animate-spin" /> Generating...</> : "Start Interview"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default AddNewInterview;
