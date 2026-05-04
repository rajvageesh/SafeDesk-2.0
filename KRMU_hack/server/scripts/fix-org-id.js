import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

async function fixDb() {
  await mongoose.connect(process.env.MONGODB_URI);
  
  // The frontend uses 699713343fa8cb7b87f1efa7
  const TARGET_ORG_ID = new mongoose.Types.ObjectId('699713343fa8cb7b87f1efa7');
  
  // Update the DSW and Admin users to match the frontend's ORG_ID
  const updatedUsers = await mongoose.connection.db.collection('users').updateMany(
    {},
    { $set: { organizationId: TARGET_ORG_ID } }
  );
  console.log(`Updated ${updatedUsers.modifiedCount} users to target Org ID.`);

  // Update all complaints to the target ORG_ID just in case any drifted
  const updatedComplaints = await mongoose.connection.db.collection('complaints').updateMany(
    {},
    { $set: { organizationId: TARGET_ORG_ID } }
  );
  console.log(`Updated ${updatedComplaints.modifiedCount} complaints to target Org ID.`);

  process.exit(0);
}

fixDb().catch(console.error);
