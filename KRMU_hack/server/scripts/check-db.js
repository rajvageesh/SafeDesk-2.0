import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

async function checkDb() {
  await mongoose.connect(process.env.MONGODB_URI);
  
  const dswUser = await mongoose.connection.db.collection('users').findOne({email: 'dsw@safedesk.com'});
  console.log('DSW User Org:', dswUser ? dswUser.organizationId : 'not found');
  
  const complaints = await mongoose.connection.db.collection('complaints').find().sort({createdAt: -1}).limit(5).toArray();
  console.log('Recent Complaints Org IDs:');
  complaints.forEach(c => console.log(`Case: ${c.caseId}, OrgID: ${c.organizationId}`));
  
  process.exit(0);
}

checkDb().catch(console.error);
