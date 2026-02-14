import image from "../assets/images/laptop-image.png";
import { RiTimeLine, RiGroupLine } from "@remixicon/react"

export default function HeroSection() {
    return (
        <>
            <div
                className="w-full px-4 lg:px-48 py-10 lg:py-8 flex flex-col justify-center lg:justify-start items-center"
            >
                <div
                    className="w-fit bg-cyan-800 border border-cyan-200 px-5 py-2 rounded-full"
                >
                    <p
                        className="text-xs text-zinc-50 tracking-wide"
                    >
                        Build Fast. Think Big. Ship Smart.
                    </p>
                </div>


                <div
                    className="w-fit text-4xl lg:text-6xl mt-4 lg:mt-5 font-semibold tracking-wide text-cyan-950 "
                >
                    TECHNOVERSE’26
                </div>

                <div
                    className="w-full lg:w-2xl mt-2 "
                >
                    <p
                        className="text-xs text-zinc-600 text-center tracking-normal leading-none "
                    >
                        <i>Technoverse’26</i> is a 36-hour innovation sprint where ideas turn into impact. From coding and design to problem-solving and collaboration, this hackathon challenges you to build real-world solutions, push your limits, and compete with the best minds around you.</p>
                </div>

                <div
                    className="flex flex-col lg:flex-row justify-center items-center gap-3 mt-8"
                >
                    <button className=" text-sm text-white tracking-wider font-medium border border-cyan-300 rounded-full bg-cyan-800 px-5 py-2 cursor-pointer hover:bg-cyan-700 transition">
                        Register Now
                    </button>

                    <p
                        className="text-xs font-semibold text-cyan-950 hover:text-zinc-600 px-3 py-1 cursor-pointer"
                    >Know More</p>
                </div>


                <div
                    className=" relative hidden lg:flex justify-center items-end gap-10 "
                >
                    <div
                        className="w-48 h-64 bg-gradient-to-b from-cyan-900 to-neutral-800 p-3 rounded-xl relative overflow-hidden"
                    >
                        <div>
                            <h3
                                className="text-sm tracking-wide leading-4 font-semibold text-zinc-100"
                            >Every Pixel. Every Bit. Every Decision Matters.</h3>
                            <p
                                className="text-xs leading-none text-zinc-400 mt-2"
                            >Precision, logic, and creativity come together to build something extraordinary.</p>
                        </div>
                        <img
                            src={image}
                            className="absolute bottom-0 -right-15 scale-150"
                            alt="Image"
                        />
                    </div>

                    <div
                        className="text-zinc-50 w-48 h-44 bg-gradient-to-b from-cyan-900 to-neutral-800 p-3 rounded-xl relative"
                    >
                        <div
                            className="absolute bottom-4"
                        >
                            <RiTimeLine />
                            <div
                                className="w-fit mt-2"
                            >
                                <h3
                                    className="text-4xl font-semibold"
                                >36</h3>
                                <p
                                    className="text-sm text-center tracking-wide -mt-2"
                                >hours</p>
                            </div>
                            <p
                                className="text-xs text-zinc-400 leading-3 font-normal mt-1"
                            >Non-Stop Innovation, code relentlessly, build fearlessly, and hustle smart to win big.</p>
                        </div>

                    </div>

                    <div
                        className="text-zinc-50 w-48 h-44 bg-gradient-to-b from-cyan-900 to-neutral-800 p-3 rounded-xl relative"
                    >
                        <div
                            className="absolute bottom-4"
                        >
                            <RiGroupLine />
                            <div
                                className="w-fit mt-2"
                            >
                                <h3
                                    className="text-lg font-semibold leading-none"
                                >Collaborate Beyond Boundaries</h3>
                                
                            </div>
                            <p
                                className="text-xs text-zinc-400 leading-3 font-normal mt-1"
                            >Connect with passionate innovators from diverse backgrounds and regions.</p>
                        </div>

                    </div>

                    <div
                        className="w-48 h-64 bg-gradient-to-b from-cyan-900 to-neutral-800 p-3 rounded-xl relative overflow-hidden"
                    >
                        <div className="w-28 h-28  absolute -top-8 -right-8 border-24 border-cyan-950 opacity-60 rounded-full"></div>
                        <div
                            className="absolute bottom-4"
                        >
                            <h3
                                className="text-xl tracking-wide leading-none font-semibold text-zinc-100"
                            >Learn What Matters. Build What Lasts.</h3>
                            <p
                                className="text-xs leading-none text-zinc-400 mt-2"
                            >Gain skills, connections, and experiences that go far beyond the hackathon.</p>
                        </div>
                    </div>

                </div>

            </div>
        </>
    )
}