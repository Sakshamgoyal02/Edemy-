import { Webhook} from "svix";
import User from "../models/User.js";


// API controller function to manage clerk user with database
export const clerkWebhooks = async (req, res) => {
     console.log("Received Webhook:", req.body);
    try {
        const whook = new Webhook (process.env.CLERK_WEBHOOK_SECRET)

        await whook.verify(JSON.stringify(req.body), {
            "svix-id": req.headers["svix-id"],
            "svix-timestamp": req.headers["svix-timestamp"],
            "svix-signature": req.headers["svix-signature"],
        })

        const{data, type} = req.body;
          console.log(data, type)
        switch (type) {
            case 'user.created': {
                const userData = {
                    _id: data.id,
                    email: data.email_addresses[0].email_address,
                    name: data.first_name + " " + data.last_name,
                    imageUrl: data.image_url
                }
                await User.create(userData)
                res.json({})
                 break;
            }

            case 'user.updated': {
              const userData = {
                    email: data.email_address[0].email_address,
                    name: data.first_name + " " + data.last_name,
                    imageUrl: data.image_url
            }
            await User.findByIdAndUpdate(data.id, userData)
            res.json({})
            break;
            }

            case 'user.deleted': {
                await User.findByIdAndDelete(data.id)
                res.json({})
                break;
            }

            default: break ;
            } 
        }catch (error) {
        res.json({success: false, message: error.message})
    }
}


// import { Webhook } from "svix";
// import User from "../models/User.js";

// // Clerk requires RAW body. So req.body is a Buffer here.
// export const clerkWebhooks = async (req, res) => {
//   try {
//     const svix_id = req.headers["svix-id"];
//     const svix_timestamp = req.headers["svix-timestamp"];
//     const svix_signature = req.headers["svix-signature"];

//     if (!svix_id || !svix_timestamp || !svix_signature) {
//       return res.status(400).json({
//         success: false,
//         message: "Missing Svix headers",
//       });
//     }

//     // raw body is already a Buffer (express.raw was used in router)
//     const wh = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

//     const event = wh.verify(req.body, {
//       "svix-id": svix_id,
//       "svix-timestamp": svix_timestamp,
//       "svix-signature": svix_signature,
//     });

//     console.log("Verified event:", event.type);

//     const { type, data } = event;

//     switch (type) {
//       case "user.created": {
//         const userData = {
//           _id: data.id,
//           email: data.email_addresses?.[0]?.email_address,
//           name: `${data.first_name} ${data.last_name}`,
//           imageUrl: data.image_url,
//         };

//         await User.findOneAndUpdate(
//           { _id: userData._id },
//           {$set: userData},
//           { upsert: true, new: true}
//         );

//         return res.json({ ok: true });
//       }

//       case "user.updated": {
//         const userData = {
//           email: data.email_addresses?.[0]?.email_address,
//           name: `${data.first_name} ${data.last_name}`,
//           imageUrl: data.image_url,
//         };

//         await User.findByIdAndUpdate(data.id, userData);
//         return res.json({ ok: true });
//       }

//       case "user.deleted": {
//         await User.findByIdAndDelete(data.id);
//         return res.json({ ok: true });
//       }

//       default:
//         console.log("Unhandled event:", type);
//         return res.json({ ok: true });
//     }
//   } catch (err) {
//     console.error("Webhook verify error:", err.message);
//     return res.status(400).json({
//       success: false,
//       message: "Verification failed: " + err.message,
//     });
//   }
// };

