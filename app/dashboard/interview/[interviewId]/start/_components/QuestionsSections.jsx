// import React from 'react'

// function QuestionsSections({mockInterviewQuestion}) {
//   return (
//     <div className='p-5 border rounded-lg'>
//       <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
//         {mockInterviewQuestion&&mockInterviewQuestion.map((question,index)=>{
//             <h2 className='p-2 bg-secondary rounded-full text-xs md:text-sm text-center cursor-pointer'>Question #{index+1}</h2>
//         })}
//       </div>
//     </div>
//   )
// }

// export default QuestionsSections

// import { Lightbulb, Volume2 } from 'lucide-react';
// import React from 'react';

// function QuestionsSections({ mockInterviewQuestion,activeQuestionIndex }) {

//   const textToSpeech=(text)=>{
//     if('speechSynthesis' in window){
//       const speech=new SpeechSynthesisUtterance(text);
//       window.speechSynthesis.speak(speech)
//     }
//     else{
//       alert('Sorry your browser does not support text to speech');
//     }
//   }
//   return mockInterviewQuestion&&(
//     <div className='p-5 border rounded-lg my-10'>
//       <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
//         {mockInterviewQuestion &&
//           mockInterviewQuestion.map((question, index) => (
//             // <h2
//             //   key={index} // Add a unique key for each item
//             //   className={`p-2 bg-secondary rounded-full text-xs md:text-sm text-center cursor-pointer
//             //    ${activeQuestionIndex===index&&'bg-purple-600 text-white'}`}
//             // >
//             //   Question #{index + 1}
//             // </h2>
//             <h2
//   key={index} // Add a unique key for each item
//   style={{
//     backgroundColor: activeQuestionIndex === index ? '#4845D2' : '', // Replace the primary color
//     color: activeQuestionIndex === index ? '#ffffff' : '', // Ensure text color changes as well
//   }}
//   className="p-2 bg-secondary rounded-full text-xs md:text-sm text-center cursor-pointer"
// >
//   Question #{index + 1}
// </h2>
//           ))}
//       </div>
//       <h2 className='my-5 text-md md:text-lg'>{mockInterviewQuestion[activeQuestionIndex]?.question}</h2>
//       <Volume2 className='cursor-pointer' onClick={()=>textToSpeech(mockInterviewQuestion[activeQuestionIndex]?.question)}/>
//       <div className='border rounded-lg p-5 bg-blue-100 mt-20'>
//         <h2 className='flex gap-2 items-center text-primary'>
//             <Lightbulb/>
//             <strong>Note:</strong>
//         </h2>
//         <h2 className='text-sm text-primary my-2'>{process.env.NEXT_PUBLIC_QUESTION_NOTE}</h2>
//       </div>
//     </div>
//   );
// }

// export default QuestionsSections;

import { Lightbulb, Volume2 } from 'lucide-react';
import React from 'react';

function QuestionsSections({ mockInterviewQuestion, activeQuestionIndex }) {
  if (!mockInterviewQuestion || mockInterviewQuestion.length === 0) return null;

  const textToSpeech = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const speech = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(speech);
    } else {
      alert('Sorry, your browser does not support text to speech');
    }
  };

  return (
    <div className="p-4 sm:p-5 border rounded-lg my-6 sm:my-8">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
        {mockInterviewQuestion.map((question, index) => (
          <h2
            key={index}
            role="button"
            tabIndex={0}
            className={`px-3 py-2 rounded-full text-[10px] sm:text-xs md:text-sm text-center cursor-pointer
              ${activeQuestionIndex === index ? 'bg-purple-600 text-white' : 'bg-secondary text-black'}`}
          >
            Question #{index + 1}
          </h2>
        ))}
      </div>

      <h2 className="my-4 sm:my-5 text-sm sm:text-base md:text-lg leading-relaxed">
        {mockInterviewQuestion[activeQuestionIndex]?.question}
      </h2>

      <Volume2
        className="cursor-pointer w-5 h-5 sm:w-6 sm:h-6"
        onClick={() => textToSpeech(mockInterviewQuestion[activeQuestionIndex]?.question)}
      />

      <div className="border rounded-lg p-4 sm:p-5 bg-blue-100 mt-6 sm:mt-10">
        <h2 className="flex gap-2 items-center text-primary text-sm sm:text-base">
          <Lightbulb />
          <strong>Note:</strong>
        </h2>
        <h2 className="text-xs sm:text-sm text-primary my-2">{process.env.NEXT_PUBLIC_QUESTION_NOTE}</h2>
      </div>
    </div>
  );
}

export default QuestionsSections;
