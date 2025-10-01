"use client"
import Webcam from "react-webcam";
import React, { useEffect, useState } from 'react'
import Image from 'next/image';
import {Button} from "/components/ui/button"
import useSpeechToText from 'react-hook-speech-to-text';
import { Mic,StopCircle } from "lucide-react";
import { toast } from "sonner";
import { chatSession } from '/utils/GeminiAIModal';
import { db } from '/utils/db.js';
import { UserAnswer } from '/utils/schema.js';
import { useUser } from "@clerk/nextjs";
import moment from "moment";

function RecordAnswerSection({mockInterviewQuestion,activeQuestionIndex,interviewData}) {
    const [userAnswer,setUserAnswer]=useState('');
    const {user}=useUser();
    const [loading,setLoading]=useState();
    const {
        error,
        interimResult,
        isRecording,
        results,
        startSpeechToText,
        stopSpeechToText,
        setResults
      } = useSpeechToText({
        continuous: true,
        useLegacyResults: false
      });

      useEffect(()=>{
        results.map((result)=>{
            setUserAnswer(prevAns=>prevAns+result?.transcript)
        })
      },[results])

      useEffect(()=>{
        if(!isRecording&&userAnswer.length>10)
        {
            UpdateUserAnswer();
        }
      },[userAnswer])

      const StartStopRecording=async()=>{
        if(isRecording)
        {
            
            stopSpeechToText()
            // if(userAnswer?.length<10)
            // {
            //     setLoading(false);
            //     toast("Error while saving your answer, Please try again")
            //     return;
            // }
            
        }
        else
        {
            startSpeechToText()
        }
      }

      const UpdateUserAnswer=async()=>{
        console.log(userAnswer)
        setLoading(true)
        const feedbackPrompt="Question:"+mockInterviewQuestion[activeQuestionIndex]?.question+" ,User Answer:"+userAnswer+",Depends on question and user answer for given interview question"+"please give us rating and feedback as area of improvement if any  " +"in just 3 to 5 lines to improve it in JSON format with rating field and feedback field"

            const result=await chatSession.sendMessage(feedbackPrompt);

            const mockJsonResp=(result.response.text()).replace('```json','').replace('```','')
            console.log(mockJsonResp);
            const JsonFeedbackResp=JSON.parse(mockJsonResp);

            const resp=await db.insert(UserAnswer).values({
                mockIdRef:interviewData?.mockId,
                question:mockInterviewQuestion[activeQuestionIndex]?.question,
                correctAns:mockInterviewQuestion[activeQuestionIndex]?.answer,
                userAns:userAnswer,
                feedback:JsonFeedbackResp?.feedback,
                rating:JsonFeedbackResp?.rating,
                userEmail:user?.primaryEmailAddress.emailAddress,
                createdAt:moment().format('DD-MM-yyyy')
            })

            if(resp)
            {
                toast("User Answer Recorded Successfully");
                setUserAnswer('');
                setResults([]);
            }
            setResults([]);
            setLoading(false);
      }
  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div className='relative flex flex-col mt-6 md:mt-10 justify-center items-center bg-black rounded-lg p-4 sm:p-5 w-full max-w-md'>
        <Image src={'/webcam.png'} width={160} height={160} alt="Webcam icon" className='absolute opacity-60'/>
        <Webcam
          mirrored={true}
          style={{
            height: 260,
            width: '100%',
            zIndex: 10,
            borderRadius: 8
          }}
        />
      </div>
      <Button variant="outline" className="my-6 sm:my-8"
        onClick={StartStopRecording}>
        {isRecording ? (
          <h2 className="text-red-600 items-center animate-pulse flex gap-2 text-sm sm:text-base">
            <StopCircle /> Stop Recording...
          </h2>
        ) : (
          <h2 className="text-primary flex gap-2 items-center text-sm sm:text-base">
            <Mic /> Record Answer
          </h2>
        )}
      </Button>
    </div>
  )
}

export default RecordAnswerSection

// "use client";

// import React, { useEffect, useState } from "react";
// import Webcam from "react-webcam";
// import Image from "next/image";
// import { Button } from "/components/ui/button";
// import useSpeechToText from "react-hook-speech-to-text";
// import { Mic, StopCircle } from "lucide-react";
// import { toast } from "sonner";
// import { chatSession } from "/utils/GeminiAIModal";
// import { db } from "/utils/db.js";
// import { UserAnswer } from "/utils/schema.js";
// import { useUser } from "@clerk/nextjs";
// import moment from "moment";

// function RecordAnswerSection({ mockInterviewQuestion, activeQuestionIndex, interviewData }) {
//   const [userAnswer, setUserAnswer] = useState("");
//   const [loading, setLoading] = useState(false);
//   const { user } = useUser();

//   const {
//     error,
//     interimResult,
//     isRecording,
//     results,
//     startSpeechToText,
//     stopSpeechToText,
//     setResults
//   } = useSpeechToText({
//     continuous: true,
//     useLegacyResults: false
//   });

//   // Append speech results to userAnswer
//   useEffect(() => {
//     if (results?.length) {
//       setUserAnswer(prev => prev + results.map(r => r.transcript).join(" "));
//     }
//   }, [results]);

//   // Automatically save answer when recording stops
//   useEffect(() => {
//     if (!isRecording && userAnswer.length > 10) {
//       UpdateUserAnswer();
//     }
//   }, [isRecording]);

//   const StartStopRecording = () => {
//     if (isRecording) {
//       stopSpeechToText();
//     } else {
//       startSpeechToText();
//     }
//   };

//   const parseAIResponse = (str) => {
//     try {
//       const cleaned = str.replace(/```json|```/g, "").trim();
//       return JSON.parse(cleaned);
//     } catch (err) {
//       try {
//         const match = str.match(/\{[\s\S]*\}/);
//         if (match) return JSON.parse(match[0]);
//       } catch {}
//       return null;
//     }
//   };

//   const UpdateUserAnswer = async () => {
//     if (!mockInterviewQuestion?.[activeQuestionIndex]) return;
//     setLoading(true);

//     const feedbackPrompt = `
// Question: ${mockInterviewQuestion[activeQuestionIndex].question}
// User Answer: ${userAnswer}
// Please give a rating and feedback in JSON format with fields "rating" and "feedback" in 3-5 lines.
// `;

//     try {
//       const result = await chatSession.sendMessage(feedbackPrompt);
//       const rawText = result.response.text();
//       const JsonFeedbackResp = parseAIResponse(rawText);

//       await db.insert(UserAnswer).values({
//         mockIdRef: interviewData?.mockId,
//         question: mockInterviewQuestion[activeQuestionIndex]?.question,
//         correctAns: mockInterviewQuestion[activeQuestionIndex]?.answer,
//         userAns: userAnswer,
//         feedback: JsonFeedbackResp?.feedback || "",
//         rating: JsonFeedbackResp?.rating || "",
//         userEmail: user?.primaryEmailAddress?.emailAddress,
//         createdAt: moment().format("DD-MM-yyyy")
//       });

//       toast("User Answer Recorded Successfully");
//       setUserAnswer("");
//       setResults([]);
//     } catch (err) {
//       console.error("Error saving user answer:", err);
//       toast("Error saving answer. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex flex-col items-center justify-center">
//       <div className="relative flex flex-col mt-10 justify-center items-center bg-black rounded-lg p-5 w-full max-w-md">
//         <Image
//           src={"/webcam.png"}
//           width={200}
//           height={200}
//           alt="Webcam icon"
//           className="absolute"
//         />
//         {typeof window !== "undefined" && (
//           <Webcam
//             mirrored
//             style={{
//               height: 300,
//               width: "100%",
//               zIndex: 10,
//             }}
//           />
//         )}
//       </div>

//       <Button
//         variant="outline"
//         className="my-8"
//         onClick={StartStopRecording}
//         disabled={loading}
//       >
//         {isRecording ? (
//           <h2 className="text-red-600 flex gap-2 items-center animate-pulse">
//             <StopCircle /> Stop Recording...
//           </h2>
//         ) : (
//           <h2 className="text-primary flex gap-2 items-center">
//             <Mic /> Record Answer
//           </h2>
//         )}
//       </Button>

//       {loading && <p className="text-gray-400 mt-2">Saving answer...</p>}
//       {error && <p className="text-red-600 mt-2">{error}</p>}
//     </div>
//   );
// }

// export default RecordAnswerSection;

// "use client";

// import React, { useState, useEffect } from "react";
// import dynamic from "next/dynamic";
// import Image from "next/image";
// import { Button } from "/components/ui/button";
// import { Mic, StopCircle } from "lucide-react";
// import { toast } from "sonner";
// import { chatSession } from "/utils/GeminiAIModal";
// import { db } from "/utils/db";
// import { UserAnswer } from "/utils/schema";
// import { useUser } from "@clerk/nextjs";
// import moment from "moment";

// // Client-only imports
// const Webcam = dynamic(() => import("react-webcam"), { ssr: false });
// const useSpeechToText = dynamic(() => import("react-hook-speech-to-text"), { ssr: false });

// function RecordAnswerSection({ mockInterviewQuestion, activeQuestionIndex, interviewData }) {
//   const [userAnswer, setUserAnswer] = useState("");
//   const { user } = useUser();
//   const [loading, setLoading] = useState(false);

//   const {
//     error,
//     interimResult,
//     isRecording,
//     results,
//     startSpeechToText,
//     stopSpeechToText,
//     setResults,
//   } = useSpeechToText ? useSpeechToText({ continuous: true, useLegacyResults: false }) : {};

//   useEffect(() => {
//     results?.forEach((res) => setUserAnswer((prev) => prev + res.transcript));
//   }, [results]);

//   const startStopRecording = () => {
//     if (!useSpeechToText) return;
//     if (isRecording) stopSpeechToText();
//     else startSpeechToText();
//   };

//   const updateUserAnswer = async () => {
//     if (!userAnswer) return;
//     setLoading(true);

//     try {
//       const feedbackPrompt = `Question: ${mockInterviewQuestion[activeQuestionIndex]?.question}, User Answer: ${userAnswer}. Return JSON with fields {rating, feedback}`;

//       const result = await chatSession.sendMessage(feedbackPrompt);
//       const mockJsonResp = result.response.text().replace(/```json|```/g, "").trim();
//       const parsedResp = JSON.parse(mockJsonResp);

//       await db.insert(UserAnswer).values({
//         mockIdRef: interviewData?.mockId,
//         question: mockInterviewQuestion[activeQuestionIndex]?.question,
//         correctAns: mockInterviewQuestion[activeQuestionIndex]?.answer,
//         userAns: userAnswer,
//         feedback: parsedResp.feedback,
//         rating: parsedResp.rating,
//         userEmail: user?.primaryEmailAddress?.emailAddress,
//         createdAt: moment().format("DD-MM-yyyy"),
//       });

//       toast("Answer Recorded!");
//       setUserAnswer("");
//       setResults([]);
//     } catch (err) {
//       console.error(err);
//       toast("Error recording answer");
//     }

//     setLoading(false);
//   };

//   useEffect(() => {
//     if (!isRecording && userAnswer.length > 10) updateUserAnswer();
//   }, [userAnswer]);

//   return (
//     <div className="flex flex-col items-center">
//       <div className="flex flex-col mt-15 justify-center items-center bg-black rounded-lg p-5 relative">
//         <Image src="/webcam.png" width={200} height={200} alt="Webcam icon" className="absolute" />
//         <Webcam mirrored style={{ height: 300, width: "100%", zIndex: 10 }} />
//       </div>

//       <Button variant="outline" className="my-8" onClick={startStopRecording}>
//         {isRecording ? (
//           <h2 className="text-red-600 flex gap-2 items-center animate-pulse"><StopCircle /> Stop Recording...</h2>
//         ) : (
//           <h2 className="text-primary flex gap-2 items-center"><Mic /> Record Answer</h2>
//         )}
//       </Button>
//     </div>
//   );
// }

// export default RecordAnswerSection;
