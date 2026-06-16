import Image from "next/image";
import CountdownTimer from "@/components/CountdownTimer/CountdownTimer";

export default function ComingSoon() {
  return (
    <main className="bg-[#040404] min-h-screen text-white overflow-hidden pb-24">
      {/* Banner Section */}
      <div className="relative min-h-[90vh] flex items-center pt-[70px]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/about-us/banner-image.jpg"
            alt="Garnet Identity Security"
            fill
            className="object-cover object-right md:object-center"
            priority
          />
          {/* Gradient overlay to ensure text readability on the left */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#040404] via-[#040404]/80 to-transparent md:w-3/4" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-[10%] relative z-10 w-full">
          <div className="max-w-[750px]">
            <h3 className="text-[#ED1B24] text-[12px] md:text-[14px] font-normal tracking-[0.05em] uppercase mb-2">
              WE'RE BUILDING THE
            </h3>
            <h1 className="text-[30px] font-normal leading-[1.05] tracking-tight mb-6">
              <span className="text-white block">FUTURE OF</span>
              <span className="text-[#ED1B24] block">IDENTITY SECURITY</span>
            </h1>

            <div className="w-[70px] h-[1px] bg-[#ED1B24] mb-6"></div>

            <p className="text-white/60 mt-6 leading-[1.4] text-[16px] font-light w-full md:w-[60%] max-w-[600px]">
              Garnet Is A Converged Identity Platform That Unifies IAM,
              IGA, PAM, EPM, And ISPM Into A Single Intelligent Control
              Plane — Bringing Clarity, Control, And Continuous Security
              To Every Identity.
            </p>

            <div className="text-white text-[16px] md:text-[20px] font-light leading-[1.2] mt-6">
              <p>One Platform. One Identity Fabric.</p>
              <p>Complete Control Over Every Identity And Access.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Countdown Section */}
      <section className="relative z-10 container mx-auto px-4 py-20 flex flex-col items-center text-center">
        <div className="relative w-full max-w-[600px] md:max-w-[1000px] mx-auto flex justify-center pointer-events-none">
          <Image
            src="/home/coming-soon.svg"
            alt="Coming Soon"
            width={1000}
            height={400}
            className="w-full h-auto object-contain"
            priority
          />
        </div>

        <div className="max-w-2xl mx-auto space-y-2 relative z-10 -mt-8 md:-mt-16 lg:-mt-24">
          <p className="text-white/80 text-[13px] md:text-[15px] font-light">
            We're Building Something Precise, Powerful, And Designed For Complete Identity Control.
          </p>
          <p className="text-white/80 text-[13px] md:text-[15px] font-light">
            Launching Soon.
          </p>
        </div>

        <CountdownTimer />
      </section>
    </main>
  );
}
