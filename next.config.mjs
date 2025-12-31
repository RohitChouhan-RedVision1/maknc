import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: "/rvdata/rvtools/env-files/makncuc.env" });

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["res.cloudinary.com"],
  },
};

export default nextConfig;
