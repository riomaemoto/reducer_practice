import { NextApiRequest, NextApiResponse } from "next";

type GetResType = {
  message: string;
  method: string;
};
type PostResType = {
  message: string;
  method: string;
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<GetResType | PostResType>
) {
  if (req.method === "GET") {
    res.status(200).json({
      message: "Hello!",
      method: req.method,
    });
  } else if (req.method === "POST") {
    const { name, message } = req.body;
    res.status(200).json({
      message: `received ${name} ${message}`,
      method: req.method,
    });
  }
}
