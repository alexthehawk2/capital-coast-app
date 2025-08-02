import { apiBaseUrl } from "@/contents/staticContent";
import axios from "axios";

export default async function sendVerifyEmailHandler(req, res) {
  const endpoint =
    process.env.NODE_ENVIRONMENT === "production"
      ? apiBaseUrl
      : "http://localhost:3001";

  const { email } = JSON.parse(Object.keys(req.body)[0]);

  try {
    const response = await axios.post(
      endpoint + "/api/auth/request-verify-email",
      { email },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    const data = response.data;
    // console.log(data);
    res.json(data);
  } catch (error) {
    console.log('something went wrong');
    // Handle error
    console.error(error.response, '123');
    res.status(500).json({ error: "An error occurred" });
  }
}
