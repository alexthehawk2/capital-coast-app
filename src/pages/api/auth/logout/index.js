import cookie from "cookie";

export default function logoutHandler(req, resp) {
  resp.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");

  const tokenCookie = cookie.serialize("token", "", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    expires: new Date(0),
    path: "/",
  });

  const userCookie = cookie.serialize("user", "", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    expires: new Date(0),
    path: "/",
  });

  resp.setHeader("Set-Cookie", [tokenCookie, userCookie]);

  resp.status(200).json({ message: "Logout successfully", status: "1" });
}
