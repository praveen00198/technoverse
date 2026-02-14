
export default function PrizePoolSection() {
    return (
        <>
            <div
                className="w-full px-4 lg:px-48 py-5 lg:py-8"
            >
                <div
                    className="flex flex-col items-center"
                >
                    <h3
                        className="w-80 lg:w-96 text-3xl lg:text-4xl text-cyan-950 text-center font-semibold leading-none "
                    >
                        Build Bold. Win Big. <span className="text-blue-400">Lead the leaderboard.</span>
                    </h3>

                    <p
                        className="w-80 lg:w-96 text-xs text-slate-600 tracking-normal text-center mt-2 lg:mt-4 "
                    >
                        Excellence deserves recognition. Compete for prestigious awards and earn your place among the best at Technoverse’26.
                    </p>
                </div>

                <div
                    className="w-full bg-slate-100 flex flex-col lg:flex-row justify-between items-stretch gap-8 lg:gap-15 mt-10"
                >
                    <div className="w-full bg-slate-200 px-5 lg:px-10 py-8 lg:py-10 rounded-md">

                        <span
                            className="px-4 py-2 bg-slate-100 text-sm text-cyan-950 font-semibold rounded"
                        >Prize Pool</span>

                        <h3
                            className="text-xl lg:text-3xl text-cyan-950 font-semibold leading-none mt-4"
                        >
                            <span className="text-xl lg:text-3xl text-cyan-800">₹</span>2.5 Lakh+ in Awards, Recognition & Opportunity
                        </h3>

                        <p
                            className="text-sm text-slate-500 font-normal leading-none mt-2"
                        >
                            Compete with some of the brightest minds and stand a chance to earn prestigious awards designed to celebrate innovation, impact, and technical brilliance.
                        </p>

                        <p
                            className="text-sm text-slate-500 mt-4"
                        >The prize pool includes:</p>
                        <ul className="list-disc pl-6 text-slate-500 text-sm space-y-0 mt-1">
                            <li>Champion & Runner-Up Distinction Awards</li>
                            <li>Special Jury Awards for Outstanding Innovation, Design Excellence, and Social Impact</li>
                            <li>Curated Goodies & Premium Swag Kits</li>
                            <li>Certificates of Participation & Merit</li>
                        </ul>
                    </div>

                    <div className="w-full grid grid-cols-2 gap-1">

                        <div className="group bg-slate-50 text-cyan-950 rounded-xl p-2 col-span-2 lg:col-span-1 lg:row-span-2 border border-slate-200 drop-shadow-xs">
                            <h2 className="text-xl font-bold mb-1">Grand Champion</h2>
                            <p className="text-md text-slate-400 leading-none mb-4">
                                Prestigious recognition and the highest honor of Technoverse’26.
                            </p>

                            <span 
                                className="text-6xl font-bold text-slate-400 group-hover:text-cyan-950"
                            >
                                25K
                            </span>
                        </div>

                        <div 
                            className="group bg-slate-50 text-cyan-950 rounded-xl p-2 border border-slate-200 drop-shadow-xs"
                        >
                            <h2 
                                className="text-lg lg:text-xl font-semibold mb-1"
                            >
                                First Runner-Up
                            </h2>
                            <p 
                                className="text-xs lg:text-sm text-slate-400 leading-none mb-4 lg:mb-8"
                            >
                                Celebrating exceptional performance and innovation.
                            </p>
                            <span 
                                className="text-6xl font-bold text-slate-400 group-hover:text-cyan-950"
                            >
                                15K
                            </span>
                        </div>

                        <div 
                            className="group bg-slate-50 text-cyan-950 rounded-xl p-2 border border-slate-200 drop-shadow-xs"
                        >
                            <h2 
                                className="text-lg lg:text-xl font-semibold mb-1 leading-none"
                            >
                                Second Runner-Up
                            </h2>
                            <p 
                                className="text-xs lg:text-sm text-slate-400 leading-none mb-5"
                            >
                                Recognizing outstanding technical excellence.
                            </p>
                            <span 
                                className="text-6xl font-bold mt-4 text-slate-400 group-hover:text-cyan-950"
                            >
                                7.5K
                            </span>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
};