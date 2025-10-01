// export const safeParseJSON = (input) => {
//   if (!input) return null;

//   let str = String(input).trim();

//   // Remove starting/ending quotes if it's a string
//   if (str.startsWith('"') && str.endsWith('"')) {
//     str = str.slice(1, -1);
//   }

//   // Replace escaped quotes
//   str = str.replace(/\\"/g, '"');

//   // Split top-level objects if they are comma-separated
//   try {
//     // Check if it's a valid array after cleaning
//     if (str.startsWith("{") && str.endsWith("}")) {
//       // Sometimes the data is like {"{...}","{...}"}
//       const parts = str.split(/"\s*,\s*"/).map((s) => {
//         if (s.startsWith('"')) s = s.slice(1);
//         if (s.endsWith('"')) s = s.slice(0, -1);
//         return JSON.parse(s);
//       });
//       return parts;
//     }
//     return JSON.parse(str); // If it's a proper JSON array
//   } catch (err) {
//     console.error("Failed to parse JSON:", err, input);
//     return null;
//   }
// };

export const safeParseJSON = (input) => {
  if (!input) return null;

  let str = String(input).trim();

  // Remove starting/ending quotes if the whole thing is quoted
  if (str.startsWith('"') && str.endsWith('"')) {
    str = str.slice(1, -1);
  }

  // Replace escaped quotes
  str = str.replace(/\\"/g, '"');

  // Extract all {...} objects
  const objects = [];
  const regex = /\{(?:[^{}]|\\\{|\\\})*?\}/g; // match top-level braces
  let match;
  while ((match = regex.exec(str)) !== null) {
    try {
      objects.push(JSON.parse(match[0]));
    } catch (err) {
      console.warn("Failed to parse object:", match[0], err);
    }
  }

  if (objects.length) return objects;

  // Fallback: try normal JSON.parse
  try {
    return JSON.parse(str);
  } catch (err) {
    console.error("Failed to parse JSON:", err, input);
    return null;
  }
};
