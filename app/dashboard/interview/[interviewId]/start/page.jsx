// "use client"
// import React, { useState } from 'react'
// import { useEffect } from 'react';
// import { useParams } from "next/navigation";
// import { db } from "/utils/db";
// import { MockInterview } from "/utils/schema";
// import { eq } from "drizzle-orm";
// import QuestionsSections from './_components/QuestionsSections'
// import RecordAnswerSection from './_components/RecordAnswerSection'
// import {Button} from "/components/ui/button"
// import Link from 'next/link';
// function StartInterview() {
//     const params = useParams();
//     const [interviewData,setInterviewData]=useState();
//     const [mockInterviewQuestion,setMockInterviewQuestion]=useState();
//     const [activeQuestionIndex,setActiveQuestionIndex]=useState(0);
//     useEffect(() => {
//         if(params?.interviewId){
//           GetInterviewDetails(params.interviewId);
//         }
//       }, [params]);
    

//       const GetInterviewDetails = async (interviewId) => {
//         try {
//           const result = await db
//             .select()
//             .from(MockInterview)
//             .where(eq(MockInterview.mockId, interviewId));
//           const jsonMockResp=JSON.parse(result[0].jsonMockResp)
//           console.log(jsonMockResp)
//           setMockInterviewQuestion(jsonMockResp)
//           setInterviewData(result[0]);
//         } catch (error) {
//           console.error("Error fetching interview details:", error);
//         }
//       };

//   return (
//     <div>
//       <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
//         {/* Questions  */}
//         <QuestionsSections mockInterviewQuestion={mockInterviewQuestion}
//         activeQuestionIndex={activeQuestionIndex} />
//         {/* Video/Audio Recordings  */}
//         <RecordAnswerSection
//         mockInterviewQuestion={mockInterviewQuestion}
//         activeQuestionIndex={activeQuestionIndex}
//         interviewData={interviewData}
//         />
//       </div>
//       <div className="flex justify-end gap-6 relative" style={{ top: '-85px' }}>
//         {activeQuestionIndex>0&&
//         <Button onClick={()=>setActiveQuestionIndex(activeQuestionIndex-1)}>Previous Question</Button>}
//         {activeQuestionIndex!=mockInterviewQuestion?.length-1&&
//         <Button onClick={()=>setActiveQuestionIndex(activeQuestionIndex+1)}>Next Question</Button>}
//         {activeQuestionIndex==mockInterviewQuestion?.length-1&&
//         <Link href={'/dashboard/interview/'+interviewData?.mockId+"/feedback"}>
//         <Button>End Interview</Button></Link>}
//       </div>
//     </div>
//   )
// }

// export default StartInterview


// "use client"
// import React, { useState, useEffect } from 'react'
// import { useParams } from "next/navigation";
// import { db } from "/utils/db";
// import { MockInterview } from "/utils/schema";
// import { eq } from "drizzle-orm";
// import QuestionsSections from './_components/QuestionsSections'
// import RecordAnswerSection from './_components/RecordAnswerSection'
// import { Button } from "/components/ui/button"
// import Link from 'next/link';

// function StartInterview() {
//     const params = useParams();
//     const [interviewData, setInterviewData] = useState();
//     const [mockInterviewQuestion, setMockInterviewQuestion] = useState();
//     const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);

//     useEffect(() => {
//         if (params?.interviewId) {
//             getInterviewDetails(params.interviewId);
//         }
//     }, [params]);

//     const safeParseJSON = (str) => {
//         try {
//             // Remove ```json ``` code fences if present
//             const cleaned = str.replace(/```json|```/g, "").trim();
//             return JSON.parse(cleaned);
//         } catch (err) {
//             try {
//                 // Fallback: extract first JSON array or object
//                 const match = str.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
//                 if (match) return JSON.parse(match[0]);
//             } catch {}
//             console.error("Failed to parse JSON:", str);
//             return null;
//         }
//     }

//     const getInterviewDetails = async (interviewId) => {
//         try {
//             const result = await db
//                 .select()
//                 .from(MockInterview)
//                 .where(eq(MockInterview.mockId, interviewId));
            
//             const jsonMockResp = safeParseJSON(result[0]?.jsonMockResp);
//             if (!jsonMockResp) {
//                 console.error("Invalid JSON stored in DB:", result[0]?.jsonMockResp);
//                 return;
//             }

//             console.log(jsonMockResp);
//             setMockInterviewQuestion(jsonMockResp);
//             setInterviewData(result[0]);
//         } catch (error) {
//             console.error("Error fetching interview details:", error);
//         }
//     };

//     return (
//         <div>
//             <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>
//                 {/* Questions  */}
//                 <QuestionsSections
//                     mockInterviewQuestion={mockInterviewQuestion}
//                     activeQuestionIndex={activeQuestionIndex}
//                 />
//                 {/* Video/Audio Recordings  */}
//                 <RecordAnswerSection
//                     mockInterviewQuestion={mockInterviewQuestion}
//                     activeQuestionIndex={activeQuestionIndex}
//                     interviewData={interviewData}
//                 />
//             </div>

//             <div className="flex justify-end gap-6 relative" style={{ top: '-85px' }}>
//                 {activeQuestionIndex > 0 &&
//                     <Button onClick={() => setActiveQuestionIndex(activeQuestionIndex - 1)}>Previous Question</Button>}
                
//                 {activeQuestionIndex !== mockInterviewQuestion?.length - 1 &&
//                     <Button onClick={() => setActiveQuestionIndex(activeQuestionIndex + 1)}>Next Question</Button>}
                
//                 {activeQuestionIndex === mockInterviewQuestion?.length - 1 &&
//                     <Link href={'/dashboard/interview/' + interviewData?.mockId + "/feedback"}>
//                         <Button>End Interview</Button>
//                     </Link>}
//             </div>
//         </div>
//     )
// }

// export default StartInterview;


"use client"

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { db } from "/utils/db";
import { MockInterview } from "/utils/schema";
import { eq } from "drizzle-orm";
import QuestionsSections from "./_components/QuestionsSections";
import dynamic from "next/dynamic";
import { Button } from "/components/ui/button";
import Link from "next/link";
import { safeParseJSON } from "/utils/safeParseJSON";

// Avoid SSR for component using browser-only APIs (e.g., speech/webcam)
const RecordAnswerSection = dynamic(() => import("./_components/RecordAnswerSection"), { ssr: false });

function StartInterview() {
  const params = useParams();
  const [interviewData, setInterviewData] = useState();
  const [mockInterviewQuestion, setMockInterviewQuestion] = useState([]);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);

  useEffect(() => {
    if (params?.interviewId) {
      getInterviewDetails(params.interviewId);
    }
  }, [params]);

  const getInterviewDetails = async (interviewId) => {
    try {
      const result = await db.select().from(MockInterview).where(eq(MockInterview.mockId, interviewId));
      const parsedJSON = safeParseJSON(result[0]?.jsonMockResp);
      const questionsArray = Array.isArray(parsedJSON) ? parsedJSON : (parsedJSON ? [parsedJSON] : []);
      setMockInterviewQuestion(questionsArray);
      setInterviewData(result[0]);
    } catch (err) {
      console.error("Error fetching interview details:", err);
    }
  };

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <QuestionsSections mockInterviewQuestion={mockInterviewQuestion} activeQuestionIndex={activeQuestionIndex} />
        <RecordAnswerSection
          mockInterviewQuestion={mockInterviewQuestion}
          activeQuestionIndex={activeQuestionIndex}
          interviewData={interviewData}
        />
      </div>

      <div className="flex justify-end gap-6 relative" style={{ top: "-85px" }}>
        {activeQuestionIndex > 0 && <Button onClick={() => setActiveQuestionIndex(activeQuestionIndex - 1)}>Previous Question</Button>}
        {activeQuestionIndex !== mockInterviewQuestion?.length - 1 && <Button onClick={() => setActiveQuestionIndex(activeQuestionIndex + 1)}>Next Question</Button>}
        {activeQuestionIndex === mockInterviewQuestion?.length - 1 && (
          <Link href={`/dashboard/interview/${interviewData?.mockId}/feedback`}>
            <Button>End Interview</Button>
          </Link>
        )}
      </div>
    </div>
  );
}

export default StartInterview;

// "use client";

// import React, { useEffect, useState } from "react";
// import { useParams } from "next/navigation";
// import { db } from "/utils/db";
// import { MockInterview } from "/utils/schema";
// import { eq } from "drizzle-orm";
// import QuestionsSections from "./_components/QuestionsSections";
// import RecordAnswerSection from "./_components/RecordAnswerSection";
// import { Button } from "/components/ui/button";
// import Link from "next/link";

// // Helper to safely parse broken JSON
// function parseBrokenJSON(str) {
//   if (!str) return [];
//   try {
//     // Attempt normal parse first
//     return JSON.parse(str);
//   } catch {
//     try {
//       // Fallback: split concatenated objects
//       const arr = str.split('},{').map((s, i, arr) => {
//         let obj = s;
//         if (i === 0) obj = obj + '}';
//         else if (i === arr.length - 1) obj = '{' + obj;
//         else obj = '{' + obj + '}';
//         // Remove extra escaping
//         obj = obj.replace(/\\"/g, '"').replace(/^"|"$/g, '');
//         return JSON.parse(obj);
//       });
//       return arr;
//     } catch (err) {
//       console.error("Failed to parse JSON:", str, err);
//       return [];
//     }
//   }
// }

// export default function StartInterview() {
//   const params = useParams();
//   const [interviewData, setInterviewData] = useState(null);
//   const [mockInterviewQuestions, setMockInterviewQuestions] = useState([]);
//   const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);

//   useEffect(() => {
//     if (params?.interviewId) {
//       getInterviewDetails(params.interviewId);
//     }
//   }, [params]);

//   const getInterviewDetails = async (interviewId) => {
//     try {
//       const result = await db
//         .select()
//         .from(MockInterview)
//         .where(eq(MockInterview.mockId, interviewId));

//       if (result?.[0]?.jsonMockResp) {
//         const questions = parseBrokenJSON(result[0].jsonMockResp);
//         setMockInterviewQuestions(questions);
//         setInterviewData(result[0]);
//       }
//     } catch (error) {
//       console.error("Error fetching interview details:", error);
//     }
//   };

//   // SSR-safe check for client-only features
//   const isClient = typeof window !== "undefined";

//   return (
//     <div className="p-5">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
//         {/* Questions Section */}
//         <QuestionsSections
//           mockInterviewQuestion={mockInterviewQuestions}
//           activeQuestionIndex={activeQuestionIndex}
//         />

//         {/* Record Answer Section */}
//         {isClient && (
//           <RecordAnswerSection
//             mockInterviewQuestion={mockInterviewQuestions}
//             activeQuestionIndex={activeQuestionIndex}
//             interviewData={interviewData}
//           />
//         )}
//       </div>

//       {/* Navigation Buttons */}
//       <div className="flex justify-end gap-6 mt-5">
//         {activeQuestionIndex > 0 && (
//           <Button onClick={() => setActiveQuestionIndex(activeQuestionIndex - 1)}>
//             Previous Question
//           </Button>
//         )}

//         {activeQuestionIndex < mockInterviewQuestions.length - 1 && (
//           <Button onClick={() => setActiveQuestionIndex(activeQuestionIndex + 1)}>
//             Next Question
//           </Button>
//         )}

//         {activeQuestionIndex === mockInterviewQuestions.length - 1 && interviewData && (
//           <Link href={`/dashboard/interview/${interviewData.mockId}/feedback`}>
//             <Button>End Interview</Button>
//           </Link>
//         )}
//       </div>
//     </div>
//   );
// }

// "use client";

// import React, { useEffect, useState } from "react";
// import dynamic from "next/dynamic";
// import { Button } from "/components/ui/button";

// // SSR-safe Webcam import
// const Webcam = dynamic(() => import("react-webcam"), { ssr: false });

// // Utility to parse broken JSON
// function parseBrokenJSON(str) {
//   if (!str) return [];
//   let cleaned = str.trim();
//   if (cleaned.startsWith('"') && cleaned.endsWith('"')) {
//     cleaned = cleaned.slice(1, -1);
//   }
//   const parts = cleaned.split(/"\s*,\s*"/);
//   const result = parts.map((part) => {
//     let objStr = part;
//     if (!objStr.startsWith("{")) objStr = "{" + objStr;
//     if (!objStr.endsWith("}")) objStr = objStr + "}";
//     objStr = objStr.replace(/\\"/g, '"');
//     return JSON.parse(objStr);
//   });
//   return result;
// }

// export default function StartInterview({ params }) {
//   const [mockInterviewQuestions, setMockInterviewQuestions] = useState([]);
//   const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
//   const [recording, setRecording] = useState(false);

//   // Fetch your interview details
//   useEffect(() => {
//     async function fetchInterview() {
//       try {
//         const res = await fetch(`/api/interview/${params.interviewId}`);
//         const data = await res.json();
//         // Parse broken JSON safely
//         const questions = parseBrokenJSON(data.jsonMockResp);
//         setMockInterviewQuestions(questions);
//       } catch (err) {
//         console.error("Failed to fetch interview:", err);
//       }
//     }
//     fetchInterview();
//   }, [params.interviewId]);

//   const startStopRecording = () => {
//     setRecording((prev) => !prev);
//     // Here you can integrate your recording logic
//   };

//   if (!mockInterviewQuestions.length) {
//     return <p>Loading questions...</p>;
//   }

//   const currentQuestion = mockInterviewQuestions[activeQuestionIndex];

//   return (
//     <div className="p-5 space-y-6">
//       <h2 className="text-2xl font-bold">Question {activeQuestionIndex + 1}</h2>
//       <p className="text-lg">{currentQuestion.question}</p>

//       <div className="flex flex-col mt-5 justify-center items-center bg-black rounded-lg p-5 relative w-full max-w-md">
//         <img
//           src="/webcam.png"
//           width={200}
//           height={200}
//           alt="Webcam icon"
//           className="absolute opacity-20"
//         />
//         <Webcam
//           mirrored
//           style={{ height: 300, width: "100%", zIndex: 10, borderRadius: 8 }}
//         />
//       </div>

//       <Button
//         variant="outline"
//         className="my-4"
//         onClick={startStopRecording}
//       >
//         {recording ? "Stop Recording" : "Start Recording"}
//       </Button>

//       <div className="flex justify-between w-full max-w-md mt-4">
//         <Button
//           disabled={activeQuestionIndex === 0}
//           onClick={() => setActiveQuestionIndex((prev) => prev - 1)}
//         >
//           Previous
//         </Button>
//         <Button
//           disabled={activeQuestionIndex === mockInterviewQuestions.length - 1}
//           onClick={() => setActiveQuestionIndex((prev) => prev + 1)}
//         >
//           Next
//         </Button>
//       </div>
//     </div>
//   );
// }

// "use client";

// import React, { useEffect, useState } from "react";
// import dynamic from "next/dynamic";
// import Image from "next/image";
// import { Button } from "/components/ui/button";

// // SSR-safe dynamic import for Webcam
// const Webcam = dynamic(() => import("react-webcam"), { ssr: false });

// // Safe JSON parser
// function safeParseJSON(str) {
//   try {
//     if (typeof str !== "string") return str;
//     const cleaned = str.replace(/^"|"$/g, "").replace(/\\"/g, '"');
//     return JSON.parse(cleaned);
//   } catch (err) {
//     console.error("Failed to parse JSON:", str, err);
//     return [];
//   }
// }

// export default function StartInterview({ interviewId }) {
//   const [questions, setQuestions] = useState([]);
//   const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
//   const [recording, setRecording] = useState(false);

//   useEffect(() => {
//     if (!interviewId) return;

//     async function fetchInterview() {
//       try {
//         const res = await fetch(`/api/interview/${interviewId}`);
//         if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
//         const data = await res.json();

//         const parsedQuestions = safeParseJSON(data.questions);
//         setQuestions(parsedQuestions);
//       } catch (err) {
//         console.error("Error fetching interview:", err);
//       }
//     }

//     fetchInterview();
//   }, [interviewId]);

//   const startStopRecording = () => setRecording((prev) => !prev);

//   if (!questions || questions.length === 0)
//     return (
//       <div className="flex justify-center items-center h-[80vh]">
//         <p className="text-gray-500">Loading questions...</p>
//       </div>
//     );

//   const activeQuestion = questions[activeQuestionIndex];

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">Interview Questions</h1>

//       <div className="bg-gray-100 p-4 rounded-lg mb-6">
//         <p className="text-lg">{activeQuestion?.question}</p>
//       </div>

//       <div className="flex flex-col mt-6 justify-center items-center bg-black rounded-lg p-5 relative">
//         <Image
//           src={"/webcam.png"}
//           width={200}
//           height={200}
//           alt="Webcam icon"
//           className="absolute opacity-20"
//         />
//         <Webcam
//           mirrored
//           style={{ height: 300, width: "100%", zIndex: 10, borderRadius: 10 }}
//         />
//       </div>

//       <Button variant="outline" className="my-8" onClick={startStopRecording}>
//         {recording ? "Stop Recording" : "Start Recording"}
//       </Button>

//       <div className="flex justify-between mt-4">
//         <Button
//           variant="secondary"
//           disabled={activeQuestionIndex === 0}
//           onClick={() =>
//             setActiveQuestionIndex((prev) => Math.max(prev - 1, 0))
//           }
//         >
//           Previous
//         </Button>
//         <Button
//           disabled={activeQuestionIndex === questions.length - 1}
//           onClick={() =>
//             setActiveQuestionIndex((prev) =>
//               Math.min(prev + 1, questions.length - 1)
//             )
//           }
//         >
//           Next
//         </Button>
//       </div>
//     </div>
//   );
// }
