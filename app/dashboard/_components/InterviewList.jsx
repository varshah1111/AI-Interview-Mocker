"use client"
import React, { useEffect,useState } from 'react'
import {useUser} from '@clerk/nextjs'
import { db } from '/utils/db'
import {desc,eq} from 'drizzle-orm'
import { MockInterview } from '/utils/schema'
import InterviewItemCard from './InterviewItemCard'
const InterviewList = () => {
    const { user } = useUser();
    const [interviewList, setInterviewList] = useState([]);
    useEffect(() => {
      user && GetInterviewList();
    }, [user]);
    const GetInterviewList = async () => {
      const result = await db
        .select()
        .from(MockInterview)
        .where(
          eq(MockInterview.createdBy, user?.primaryEmailAddress?.emailAddress)
        )
        .orderBy(desc(MockInterview.id));
  
      console.log(
        result
      );
      setInterviewList(result)
    };
    return (
      <div>
        <h2 className="font-medium text-xl">Previous Mock Interview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-3">
          {interviewList&&interviewList.map((interview,index)=>(
              <InterviewItemCard interview={interview} key={index}/>
          ))}
        </div>
      </div>
    );
  };
  

export default InterviewList

// "use client";
//  import React, { useEffect,useState } from 'react'
//  import {useUser} from '@clerk/nextjs'
//  import { db } from '/utils/db'
//  import {desc,eq} from 'drizzle-orm'
// import { MockInterview } from '/utils/schema'
//  import { InterviewItemCard } from "./InterviewItemCard";

// const InterviewList = () => {
//   const { user } = useUser();
//   const [interviewList, setInterviewList] = useState([]);

//   // Define the function before useEffect
//   const getInterviewList = async () => {
//     if (!user) return; // Prevent running if user is undefined

//     try {
//       const result = await db
//         .select()
//         .from(MockInterview)
//         .where(eq(MockInterview.createdBy, user?.primaryEmailAddress?.emailAddress))
//         .orderBy(desc(MockInterview.id));

//       console.log("Fetched Interviews:", result);
//       setInterviewList(result);
//     } catch (error) {
//       console("Error fetching interviews:", error);
//     }
//   };

//   // Fetch data when the user is available
//   useEffect(() => {
//     if (user) {
//       getInterviewList();
//     }
//   }, [user]);

//   return (
//     <div>
//       <h2 className="font-medium text-xl">Previous Mock Interviews</h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-3">
//         {interviewList.length > 0 ? (
//           interviewList.map((interview, index) => (
//             <InterviewItemCard interview={interview} key={index} />
//           ))
//         ) : (
//           <p>No interviews found.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default InterviewList;

