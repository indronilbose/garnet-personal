"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import Container from "@/components/Container/Container";

export default function NotFound() {
  return (
    <main className="relative min-h-[80vh] flex flex-col items-center justify-center overflow-hidden bg-[#040404] pt-[70px]">
      {/* Background Gradient Effect */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background: "radial-gradient(circle at 50% 50%, #ED1B24 0%, transparent 70%)",
          filter: "blur(120px)"
        }}
      />
      
      {/* Decorative Blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] bg-primary/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[350px] h-[350px] bg-primary/15 rounded-full blur-[150px] pointer-events-none" />

      <Container className="relative z-20 py-20">
        <div className="flex flex-col items-center text-center">
          {/* Main 404 Message */}
          <div className="relative mb-6">
            <motion.h1 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-[120px] md:text-[200px] font-bold leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white/80 to-transparent opacity-20 select-none"
            >
              404
            </motion.h1>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-4xl md:text-6xl font-light text-white tracking-tight drop-shadow-lg">
                Page Not Found
              </span>
            </div>
          </div>

          <div className="max-w-lg mb-12">
            <p className="text-white/70 text-base md:text-lg font-light leading-relaxed">
              The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>
          </div>

          {/* Action Button - Only Home */}
          <div className="flex flex-col sm:flex-row items-center justify-center">
            <Button
              asChild
              variant="secondary"
              className="bg-[#FAFAFA] hover:bg-white text-[#040404] h-12 px-10 text-sm font-light tracking-[-0.03em] rounded-full flex items-center gap-3 transition-all duration-300 group shadow-lg"
            >
              <Link href="/">
                <div className="flex items-center justify-center w-5 h-5 rounded-sm bg-[#ED1B24] group-hover:scale-110 transition-transform">
                  <Home className="w-3 h-3 text-white" />
                </div>
                Back to Home
              </Link>
            </Button>
          </div>
        </div>
      </Container>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 z-10 opacity-[0.03] pointer-events-none" 
        style={{ 
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} 
      />
    </main>
  );
}
