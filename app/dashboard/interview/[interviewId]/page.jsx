// "use client"
// import React, { useEffect } from 'react'
// import {db} from '/utils/db'
// import {MockInterview} from '/utils/schema'
// import {eq} from 'drizzle-orm'

// function Interview({params}) {

//     useEffect(()=>{
//         console.log(params.interviewId)
//         GetInterviewDetails();
//     },[])

//     const GetInterviewDetails=async()=>{
//         const result=await db.select().from(MockInterview)
//         .where(eq(MockInterview.mockId,params.interviewId))

//         console.log(result);
//     }
//   return (
//     <div>
//       Interview
//     </div>
//   )
// }

// export default Interview


// "use client";

// import React, { useEffect, useState } from "react";
// import { db } from "/utils/db";
// import { MockInterview } from "/utils/schema";
// import { eq } from "drizzle-orm";
// import { useParams } from "next/navigation";
// import Webcam from "react-webcam";
// import { Lightbulb, WebcamIcon } from "lucide-react";
// import {Button} from "/components/ui/button";
// function Interview() {
//   const params = useParams(); // Automatically resolves the params promise

//   const [interviewData,setInterviewData]=useState();
//   const [webCamEnabled,setWebCamEnabled]=useState(false);
//   useEffect(() => {
//     if (params?.interviewId) {
//       console.log(params.interviewId);
//       GetInterviewDetails(params.interviewId);
//     }
//   }, [params]);

// // used to get interview details by mockid/interviewid 

//   const GetInterviewDetails = async (interviewId) => {
//     try {
//       const result = await db
//         .select()
//         .from(MockInterview)
//         .where(eq(MockInterview.mockId, interviewId));

//       setInterviewData(result[0]);
//     } catch (error) {
//       console.error("Error fetching interview details:", error);
//     }
//   };

//   return <div className="my-10">
//     <h2 className="font-bold text-2xl">Lets Get Started</h2>
//     <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
//     <div className="flex flex-col my-5 gap-5 ">
//         <div className="flex flex-col p-5 rounded-lg border gap-5">
//         <h2 className="text-lg"><strong>Job Role/Job Position: </strong>{interviewData.jobPosition}</h2>
//         <h2 className="text-lg"><strong>Job Description: </strong>{interviewData.jobDesc}</h2>
//         <h2 className="text-lg"><strong>Years of Experience: </strong>{interviewData.jobExperience}</h2>
//         </div>
//         <div className="p-5 border rounded-lg border-yellow-300 bg-yellow-100">
//             <h2 className="flex gap-2 items-center text-yellow-500"><Lightbulb/><strong>Information</strong></h2>
//             <h2 className="mt-3 text-yellow-500">{process.env.NEXT_PUBLIC_INFORMATION}</h2>
//         </div>
//     </div>
//     <div>
//     {webCamEnabled?  <Webcam 
//     onUserMedia={()=>setWebCamEnabled(true)}
//     onUserMediaError={()=>setWebCamEnabled(false)}
//     mirrored={true}
//     style={{
//         height:300,
//         width:300
//     }}
//         /> 
//     :
//     <>
//     <WebcamIcon className="h-72 w-full my-7 p-20 bg-secondary rounded-lg border" />
//     <Button variant="ghost" className="w-full" onClick={()=>setWebCamEnabled(true)}>Enable Web Cam and Microphone</Button>
//     </>
//     }
//     </div>
//     </div>
//     <div className="flex justify-end items-end">
//         <Link href={'dashboard/interview/'+params.interviewId+'/start'}>
//         <Button>Start Interview</Button>
//         </Link>
//     </div>
//   </div>
// }

// export default Interview;

// "use client";

// import React, { useEffect, useState } from "react";
// import { db } from "/utils/db";
// import { MockInterview } from "/utils/schema";
// import { eq } from "drizzle-orm";
// import { useParams } from "next/navigation";
// import Webcam from "react-webcam";
// import { Lightbulb, WebcamIcon } from "lucide-react";
// import { Button } from "/components/ui/button";
// import Link from "next/link";

// function Interview() {
//   const params = useParams();
//   const [interviewData, setInterviewData] = useState(null); // Initialize as null
//   const [webCamEnabled, setWebCamEnabled] = useState(false);

//   useEffect(() => {
//     if (params?.interviewId) {
//       GetInterviewDetails(params.interviewId);
//     }
//   }, [params]);

//   // Function to fetch interview details by mockId/interviewId
//   const GetInterviewDetails = async (interviewId) => {
//     try {
//       const result = await db
//         .select()
//         .from(MockInterview)
//         .where(eq(MockInterview.mockId, interviewId));
//       setInterviewData(result[0]);
//     } catch (error) {
//       console.error("Error fetching interview details:", error);
//     }
//   };

//   return (
//     <div className="my-10">
//       <h2 className="font-bold text-2xl">Let's Get Started</h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
//         <div className="flex flex-col my-5 gap-5 ">
//           <div className="flex flex-col p-5 rounded-lg border gap-5">
//             <h2 className="text-lg">
//               <strong>Job Role/Job Position: </strong>
//               {interviewData?.jobPosition || "Loading..."}
//             </h2>
//             <h2 className="text-lg">
//               <strong>Job Description: </strong>
//               {interviewData?.jobDesc || "Loading..."}
//             </h2>
//             <h2 className="text-lg">
//               <strong>Years of Experience: </strong>
//               {interviewData?.jobExperience || "Loading..."}
//             </h2>
//           </div>
//           <div className="p-5 border rounded-lg border-yellow-300 bg-yellow-100">
//             <h2 className="flex gap-2 items-center text-yellow-500">
//               <Lightbulb />
//               <strong>Information</strong>
//             </h2>
//             <h2 className="mt-3 text-yellow-500">
//               {process.env.NEXT_PUBLIC_INFORMATION || "No additional information available."}
//             </h2>
//           </div>
//         </div>
//         <div>
//           {webCamEnabled ? (
//             <Webcam
//               onUserMedia={() => setWebCamEnabled(true)}
//               onUserMediaError={() => setWebCamEnabled(false)}
//               mirrored={true}
//               style={{
//                 height: 300,
//                 width: 300,
//               }}
//             />
//           ) : (
//             <>
//               <WebcamIcon className="h-72 w-full my-7 p-20 bg-secondary rounded-lg border" />
//               <Button
//                 variant="ghost"
//                 className="w-full"
//                 onClick={() => setWebCamEnabled(true)}
//               >
//                 Enable Web Cam and Microphone
//               </Button>
//             </>
//           )}
//         </div>
//       </div>
//       <div className="flex justify-end items-end">
//         <Link href={`/dashboard/interview/${params?.interviewId}/start`}>
//           <Button>Start Interview</Button>
//         </Link>
//       </div>
//     </div>
//   );
// }

// export default Interview;

"use client";

import React, { useEffect, useState } from "react";
import { db } from "/utils/db";
import { MockInterview } from "/utils/schema";
import { eq } from "drizzle-orm";
import { useParams } from "next/navigation";
import Webcam from "react-webcam";
import { Lightbulb, WebcamIcon } from "lucide-react";
import { Button } from "/components/ui/button";
import Link from "next/link";

function Interview() {
  const params = useParams();
  const [interviewData, setInterviewData] = useState(null);
  const [webCamEnabled, setWebCamEnabled] = useState(false);

  useEffect(() => {
    if (params?.interviewId) {
      getInterviewDetails(params.interviewId);
    }
  }, [params]);

  const getInterviewDetails = async (interviewId) => {
    try {
      const result = await db
        .select()
        .from(MockInterview)
        .where(eq(MockInterview.mockId, interviewId));
      setInterviewData(result[0]);
    } catch (error) {
      console.error("Error fetching interview details:", error);
    }
  };

  return (
    <div className="my-10">
      <h2 className="font-bold text-2xl">Let's Get Started</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-5">
        {/* Left Panel: Job Info */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-col p-5 rounded-lg border gap-5">
            <h2 className="text-lg">
              <strong>Job Role/Job Position: </strong>
              {interviewData?.jobPosition || "Loading..."}
            </h2>
            <h2 className="text-lg">
              <strong>Job Description: </strong>
              {interviewData?.jobDesc || "Loading..."}
            </h2>
            <h2 className="text-lg">
              <strong>Years of Experience: </strong>
              {interviewData?.jobExperience || "Loading..."}
            </h2>
          </div>

          <div className="p-5 border rounded-lg border-yellow-300 bg-yellow-100">
            <h2 className="flex gap-2 items-center text-yellow-500">
              <Lightbulb />
              <strong>Information</strong>
            </h2>
            <h2 className="mt-3 text-yellow-500">
              {process.env.NEXT_PUBLIC_INFORMATION ||
                "No additional information available."}
            </h2>
          </div>
        </div>

        {/* Right Panel: Webcam */}
        <div className="flex flex-col items-center">
          {typeof window !== "undefined" && webCamEnabled ? (
            <Webcam
              onUserMedia={() => setWebCamEnabled(true)}
              onUserMediaError={() => setWebCamEnabled(false)}
              mirrored
              style={{ height: 300, width: 300 }}
            />
          ) : (
            <>
              <WebcamIcon className="h-72 w-full my-7 p-20 bg-secondary rounded-lg border" />
              <Button
                variant="ghost"
                className="w-full"
                onClick={() => setWebCamEnabled(true)}
              >
                Enable Web Cam and Microphone
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="flex justify-end mt-5">
        <Link href={`/dashboard/interview/${params?.interviewId}/start`}>
          <Button>Start Interview</Button>
        </Link>
      </div>
    </div>
  );
}

export default Interview;
