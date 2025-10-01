/** @type {import("drizzle-kit").Config} */
export default{
    schema:"./utils/schema.js",
    dialect:'postgresql',
    dbCredentials:{
        url:'postgresql://neondb_owner:hgWQynRdropp03UBs@ep-noisy-sun-a51u3109.us-east-2.aws.neon.tech/neondb?sslmode=require'
    }
};