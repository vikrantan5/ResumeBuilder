// // Backend code example
// import express from "express";
// import axios from "axios";

// const router = express.Router();

// import dotenv from "dotenv"

// dotenv.config();

// router.post('/api/linkedin/auth', async (req, res) => {
//   const { profileUrl } = req.body;
//   const state = crypto.randomBytes(16).toString('hex');
  
//   const authUrl = `https://www.linkedin.com/oauth/v2/authorization?` +
//     `response_type=code&` +
//     `client_id=${process.env.LINKEDIN_CLIENT_ID}&` +
//     `redirect_uri=${encodeURIComponent(process.env.LINKEDIN_REDIRECT_URI)}&` +
//     `state=${state}&` +
//     `scope=r_liteprofile%20r_emailaddress%20r_basicprofile`;

//   res.json({ authUrl });
// });

// router.post('/api/linkedin/profile', async (req, res) => {
//   const { code } = req.body;
  
//   try {
//     // Exchange code for access token
//     const tokenResponse = await axios.post('https://www.linkedin.com/oauth/v2/accessToken', {
//       grant_type: 'authorization_code',
//       code,
//       client_id: process.env.LINKEDIN_CLIENT_ID,
//       client_secret: process.env.LINKEDIN_CLIENT_SECRET,
//       redirect_uri: process.env.LINKEDIN_REDIRECT_URI,
//     });

//     const accessToken = tokenResponse.data.access_token;

//     // Fetch profile data using LinkedIn APIs
//     const profileData = await fetchLinkedInProfile(accessToken);
    
//     res.json(profileData);
//   } catch (error) {
//     console.error('LinkedIn API error:', error);
//     res.status(500).json({ error: 'Failed to fetch LinkedIn profile' });
//   }
// });


// router.listen(process.env.PORT ,()=>{
//     console.log("server is running")
// })



// import express from "express";
// import axios from "axios";
// import dotenv from "dotenv";
// import crypto from "crypto";

// dotenv.config();

// const app = express();
// app.use(express.json());

// // Route: Get LinkedIn Auth URL
// app.post("/api/linkedin/auth", async (req, res) => {
//   const { profileUrl } = req.body;
//   const state = crypto.randomBytes(16).toString("hex");

//   const authUrl =
//     `https://www.linkedin.com/oauth/v2/authorization?` +
//     `response_type=code&` +
//     `client_id=${process.env.LINKEDIN_CLIENT_ID}&` +
//     `redirect_uri=${encodeURIComponent(process.env.LINKEDIN_REDIRECT_URI)}&` +
//     `state=${state}&` +
//     `scope=r_liteprofile%20r_emailaddress`;

//   res.json({ authUrl });
// });

// // Route: Fetch LinkedIn Profile
// app.post("/api/linkedin/profile", async (req, res) => {
//   const { code } = req.body;

//   try {
//     // Exchange code for access token
//     const tokenResponse = await axios.post(
//       "https://www.linkedin.com/oauth/v2/accessToken",
//       null, // body must be null because data is sent as query params
//       {
//         params: {
//           grant_type: "authorization_code",
//           code,
//           client_id: process.env.LINKEDIN_CLIENT_ID,
//           client_secret: process.env.LINKEDIN_CLIENT_SECRET,
//           redirect_uri: process.env.LINKEDIN_REDIRECT_URI,
//         },
//         headers: { "Content-Type": "application/x-www-form-urlencoded" },
//       }
//     );

//     const accessToken = tokenResponse.data.access_token;

//     // Example profile fetch
//     const profileResponse = await axios.get(
//       "https://api.linkedin.com/v2/me",
//       {
//         headers: { Authorization: `Bearer ${accessToken}` },
//       }
//     );

//     res.json(profileResponse.data);
//   } catch (error) {
//     console.error("LinkedIn API error:", error.response?.data || error.message);
//     res.status(500).json({ error: "Failed to fetch LinkedIn profile" });
//   }
// });

// // Start the server ✅
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`🚀 Server running at http://localhost:${PORT}`);
// });














import express from "express";
import axios from "axios";
import dotenv from "dotenv";
import crypto from "crypto";


import cors from "cors"
dotenv.config();

const app = express();
app.use(express.json());

app.use(cors({
  origin: 'http://localhost:5173', // your frontend URL
  methods: ['GET', 'POST'],
  credentials: true,
}));

// ✅ Route: Get LinkedIn Auth URL
app.post("/api/linkedin/auth", async (req, res) => {
  const state = crypto.randomBytes(16).toString("hex");

  const authUrl =
    `https://www.linkedin.com/oauth/v2/authorization?` +
    `response_type=code&` +
    `client_id=${process.env.LINKEDIN_CLIENT_ID}&` +
    `redirect_uri=${encodeURIComponent(process.env.LINKEDIN_REDIRECT_URI)}&` +
    `state=${state}&` +
    `scope=r_liteprofile%20r_emailaddress`;

  res.json({ authUrl });
});

// ✅ Route: Fetch LinkedIn Profile + Email + Picture
app.post("/api/linkedin/profile", async (req, res) => {
  const { code } = req.body;

  try {
    // 1. Exchange code for access token
    const tokenResponse = await axios.post(
      "https://www.linkedin.com/oauth/v2/accessToken",
      null,
      {
        params: {
          grant_type: "authorization_code",
          code,
          client_id: process.env.LINKEDIN_CLIENT_ID,
          client_secret: process.env.LINKEDIN_CLIENT_SECRET,
          redirect_uri: process.env.LINKEDIN_REDIRECT_URI,
        },
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      }
    );

    const accessToken = tokenResponse.data.access_token;

    // 2. Fetch basic profile (name, headline, id, picture)
    const profileResponse = await axios.get(
      "https://api.linkedin.com/v2/me?projection=(id,localizedFirstName,localizedLastName,profilePicture(displayImage~:playableStreams))",
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );

    // 3. Fetch email
    const emailResponse = await axios.get(
      "https://api.linkedin.com/v2/emailAddress?q=members&projection=(elements*(handle~))",
      { headers: { Authorization: `Bearer ${accessToken}` } }
    );

    // ✅ Format Resume JSON
    const profile = profileResponse.data;
    const email = emailResponse.data.elements[0]["handle~"].emailAddress;

    const resumeData = {
      name: `${profile.localizedFirstName} ${profile.localizedLastName}`,
      email: email,
      headline: profile.headline || "Aspiring Professional",
      picture:
        profile.profilePicture?.["displayImage~"]?.elements[0]?.identifiers[0]
          ?.identifier || null,
      experience: [], // You’ll need r_fullprofile scope for jobs (paid API)
      education: [],  // Same here
      skills: [],     // Needs LinkedIn Talent API
    };

    res.json({ success: true, data: resumeData });
  } catch (error) {
    console.error("LinkedIn API error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch LinkedIn profile" });
  }
});

// ✅ Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
