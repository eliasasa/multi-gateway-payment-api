import dotenv from "dotenv"

dotenv.config()

export const env = {
  port: process.env.PORT || 3000,

  gateway1: {
    url: process.env.GATEWAY1_URL || "",
    email: process.env.GATEWAY1_EMAIL || "",
    token: process.env.GATEWAY1_TOKEN || ""
  },

  gateway2: {
    url: process.env.GATEWAY2_URL || "",
    token: process.env.GATEWAY2_TOKEN || "",
    secret: process.env.GATEWAY2_SECRET || ""
  }
}