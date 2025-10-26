import React from "react";
import { Navbar, Footer } from "@/widgets/layout";
import routes from "@/routes"; // for Navbar links
import { Typography } from "@material-tailwind/react";

export function Features() {
  return (
    <>
    

      {/* MAIN CONTENT */}
      <section className="flex flex-col items-center justify-center h-[80vh] text-center px-6 bg-gray-900 text-white">
        <Typography variant="h2" color="white" className="font-bold mb-4">
          Features Coming Soon
        </Typography>
        <Typography
          variant="lead"
          color="white"
          className="max-w-2xl opacity-80"
        >
          Explore our upcoming AI-powered tools that enhance creativity,
          accuracy, and collaboration in media and communication.
        </Typography>
      </section>

      {/* FOOTER */}
      <div className="bg-white text-white">
        <Footer />
        <div className="text-center py-4 text-sm opacity-80">
          © 2025 PressMind. All rights reserved.
        </div>
      </div>
    </>
  );
}

export default Features;
