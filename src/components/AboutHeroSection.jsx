

export default function About() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-8">
            {/* Main Card Container */}
            <div className="relative w-full max-w-5xl lg:aspect-[16/9] overflow-hidden rounded-[40px] shadow-2xl bg-gradient-to-br from-[#4DB0A8] via-[#2A6B66] to-[#0B2524] text-white p-12 flex flex-col justify-between">

                {/* Background Decorative Glow */}
                <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-white/5 blur-[120px] rounded-full pointer-events-none" />

                {/* Branding Section */}
                <div className="relative z-10 mt-8 select-none">
                    <div className="flex flex-col leading-none">
                        {/* TECHNO Row */}
                        <div className="flex items-baseline gap-4">
                            <h1 className="text-9xl font-black tracking-tighter opacity-40">TECHNO</h1>
                            <div className="flex items-center text-xs tracking-[0.3em] font-medium opacity-30">
                                <span className="relative inline-block mr-2">
                                    LOGICAL
                                    <span className="absolute inset-x-0 top-1/2 h-[1px] bg-red-500 -rotate-12"></span>
                                </span>
                                <span>CRATS</span>
                            </div>
                        </div>

                        {/* VERSE Row */}
                        <div className="w-full flex items-baseline text-center ml-32 -mt-6">
                            <span className="text-xl tracking-[0.4em] font-bold opacity-20 mr-0 mb-3">UNI</span>
                            <h1 className="text-9xl font-black tracking-tighter opacity-30 leading-none">VERSE</h1>
                        </div>
                    </div>
                </div>

                {/* Text Content Section */}
                <div className="relative z-10 max-w-2xl">
                    <h2 className="text-xl font-bold mb-4 tracking-wide text-slate-50">
                        Ignite Innovation — Where Knowledge Meets Real-World Impact
                    </h2>

                    <p className="text-sm leading-relaxed text-slate-400 font-light">
                        "Where Knowledge, Innovation, and Skills Converge" — represents the idea of building a universe of technology-driven learning and creativity. It envisions a platform where students from diverse disciplines come together to explore, experiment, and innovate beyond the boundaries of classrooms.
                    </p>
                </div>

            </div>
        </div>
    );
}
