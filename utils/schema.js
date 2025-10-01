// import { serial, varchar } from "drizzle-orm/mysql-core";
// import { pgTable,text } from "drizzle-orm/pg-core";

// export const MockInterview=pgTable('mockInterview',{
//     id:serial('id').primaryKey(),
//     jsonMockResp:text('jsonMockResp').notNull(),
//     jobposition:varchar('jobPosition').notNull(),
//     jobDesc:varchar('jobDesc').notNull(),
//     jobExperience:varchar('jobExperience').notNull(),
//     createdBy:varchar('createdBy').notNull(),
//     createdAt:varchar('createdAt'),
//     mockId:varchar('mockId').notNull()
// })


import { serial, varchar, text } from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";

export const MockInterview = pgTable("mockInterview", {
  id: serial("id").primaryKey(), // Serial primary key for PostgreSQL
  jsonMockResp: text("jsonMockResp").notNull(), // Text column for JSON responses
  jobPosition: varchar("jobPosition", { length: 255 }).notNull(), // varchar with length specified
  jobDesc: varchar("jobDesc", { length: 255 }).notNull(),
  jobExperience: varchar("jobExperience", { length: 255 }).notNull(),
  createdBy: varchar("createdBy", { length: 255 }).notNull(),
  createdAt: varchar("createdAt", { length: 255 }), // Optional varchar
  mockId: varchar("mockId", { length: 255 }).notNull(),
});

export const UserAnswer=pgTable('userAnswer',{
  id: serial("id").primaryKey(),
  mockIdRef:varchar("mockId", { length: 255 }).notNull(),
  question:varchar('question').notNull(),
  correctAns:text('correctAns'),
  userAns:text('userAns'),
  feedback:text('feedback'),
  rating:varchar('rating'),
  userEmail:varchar('userEmail'),
  createdAt:varchar('createdAt'),
  


})
