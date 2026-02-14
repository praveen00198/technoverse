import { Link } from "react-router-dom";
import { RiMapPinFill, RiArrowRightUpLine, RiTimeFill, RiCalendarFill, RiDoubleQuotesL, RiHotelBedFill } from '@remixicon/react';
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-cards";

import Card from "../components/DetailsListCapsule";
import Image from "../assets/images/laptop-image.png"
import CollegeImage from "../assets/images/college-image.png"
import Calender from "../assets/images/calender-image.png"

export default function DetailsCardContainerSection() {
    return (
        <>
            <div className="w-full px-4 lg:px-32 py-5 lg:py-8 flex flex-col items-center bg-[#bcd6e791] ">
                <h3
                    className="w-80 lg:w-96 text-3xl lg:text-4xl text-cyan-950 text-center font-semibold leading-none "
                >
                    Are you ready to <span className="text-blue-400">challenge yourself?</span>
                </h3>

                <p
                    className="w-80 lg:w-96 text-xs text-slate-600 tracking-normal text-center mt-4 "
                >
                    Not just another hackathon — a test of creativity and endurance.
                    Bring your ideas, your team, and your ambition.</p>

                <div
                    className="hidden md:flex justify-center flex-wrap gap-0.5 mt-10"
                >

                    <div className="w-80 h-84 bg-stone-50 text-cyan-950 p-4 rounded-2xl relative overflow-hidden">
                        <div
                            className="absolute z-10"
                        >
                            <RiTimeFill />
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
                                className="w-30 text-xs text-zinc-500 leading-3 font-normal mt-1"
                            >
                                Non-stop hacking, non-stop coding, and non-stop fun.
                            </p>

                        </div>
                        <img
                            src={Image}
                            className="absolute bottom-1 -right-32 scale-150 opacity-85 "
                            alt="Image"
                        />
                    </div>

                    <div className="w-80 h-84 bg-zinc-50 text-cyan-950  p-4 rounded-2xl relative overflow-hidden">
                        <div
                            className="absolute bottom-6 z-10"
                        >
                            <RiCalendarFill />
                            <div
                                className="w-fit mt-2"
                            >
                                <h3
                                    className="text-4xl font-semibold"
                                >04</h3>
                                <p
                                    className="text-sm text-center tracking-wide -mt-2"
                                >April'26</p>
                            </div>
                            <p
                                className="text-xl text-zinc-500 leading-none font-normal mt-1"
                            >
                                From 04<sup>th</sup> April 2026 onwards to 36 hours. Save the date — innovation begins here.
                            </p>

                        </div>
                        <img
                            src={Calender}
                            className="absolute hidden -bottom-20 -right-24 scale-90 opacity-85 "
                            alt="Image"
                        />

                    </div>

                    <div className="w-80 h-84 text-cyan-950 bg-zinc-50  rounded-2xl relative overflow-hidden">
                        <div
                            className="min-h-full p-4 z-10 flex flex-col justify-between"
                        >
                            <div>
                                <RiMapPinFill />
                                <div
                                    className=" mt-2"
                                >
                                    <h3
                                        className="text-4xl font-semibold"
                                    >
                                        TIT & Science
                                    </h3>
                                    <p
                                        className="text-sm tracking-wide -mt-1"
                                    >Bhopal, Madhya Pradesh</p>
                                </div>
                                <p
                                    className="text-sm text-zinc-500 leading-none font-normal mt-1"
                                >
                                    Technocrats Institute Of Technology & Science, Anand Nagar, Bhopal - 462021, Madhya Pradesh, India
                                </p>
                            </div>

                            <Link
                                to="https://www.google.com/maps/search/technocrats+institute+of+technology/@23.2299495,77.5117099,12z?entry=ttu&g_ep=EgoyMDI2MDIxMC4wIKXMDSoASAFQAw%3D%3D"
                                className="w-fit z-10 bg-cyan-800 border border-cyan-300 hover:bg-cyan-700 text-sm text-slate-50 tracking-normal rounded-full px-4 py-2 flex justify-center items-center gap-2"
                                target="_blank"
                            >
                                Open Map <RiArrowRightUpLine />
                            </Link>

                        </div>
                        <div
                            className='absolute bottom-0'
                        >
                            <img
                                src={CollegeImage}
                                alt="Technocrats Institute of Technology & Science, Bhopal"
                                className=" opacity-50 scale-120"
                                draggable="false"
                            />
                        </div>

                    </div>

                    <div className="w-80 h-84 bg-zinc-50 text-cyan-950 p-4 rounded-2xl relative overflow-hidden">
                        <div
                            className="absolute z-10"
                        >
                            <RiHotelBedFill />
                            <div
                                className="w-fit mt-2"
                            >
                                <h3
                                    className="text-4xl leading-none font-semibold"
                                >Food & Accommodation</h3>
                                <p
                                    className="text-sm leading-none tracking-wide mt-1"
                                >Stay comfortably, build confidently.</p>
                            </div>
                            <p
                                className="text-xs text-zinc-400 leading-3 font-normal mt-2"
                            >
                                Comfortable accommodation and nutritious meals will be provided for all participants throughout the 3-day hackathon. Focus on building, not logistics — we’ve got you covered.
                            </p>

                        </div>

                    </div>

                    <div
                        className="w-80 h-84 bg-zinc-50 p-4 rounded-2xl relative overflow-hidden grid place-items-center"
                    >

                        <div
                            className="flex flex-col items-center gap-4"
                        >

                            <Card
                                title="Registration Deadline"
                                description={<>Registration will be closed on <strong>31 March'26</strong></>}
                                date="31"
                                super="st"
                                month="March"
                            />

                            <Card
                                title="Problem Statement"
                                description="Problem statements will be released after the inaugration."
                                date="04"
                                super="th"
                                month="April"
                            />

                            <Card
                                title="Prize Distribution"
                                description="Prize distribution will take place after the hackathon"
                                date="07"
                                super="th"
                                month="April"
                            />

                        </div>

                    </div>

                    <div className="w-80 h-84 bg-zinc-50 p-4 rounded-2xl relative overflow-hidden">
                        <div
                            className="absolute bottom-8 z-10 text-cyan-950"
                        >
                            <RiDoubleQuotesL size={36} />
                            <h3
                                className="text-xl leading-none tracking-normal font-semibold mt-4"
                            >
                                Join us for an unforgettable 36-hour journey of innovation, collaboration, and creativity. Mark the date, gather your team, and get ready to build something impactful.
                            </h3>


                        </div>

                    </div>


                </div>



                <div className="md:hidden w-full mt-5">
                    <Swiper
                        effect={"cards"}
                        grabCursor={true}
                        modules={[EffectCards]}
                        className="w-full h-[24rem]"
                    >

                        <SwiperSlide>
                            <div className="w-full h-full flex justify-center items-center">
                                <div className="w-full h-full bg-stone-50 text-cyan-950 p-4 rounded-2xl relative overflow-hidden">

                                    <div className="absolute z-10">
                                        <RiTimeFill />
                                        <div className="w-fit mt-2">
                                            <h3 className="text-4xl font-semibold">36</h3>
                                            <p className="text-sm text-center tracking-wide -mt-2">hours</p>
                                        </div>
                                        <p className="w-30 text-xs text-zinc-500 leading-3 font-normal mt-1">
                                            Non-stop hacking, non-stop coding, and non-stop fun.
                                        </p>
                                    </div>

                                    <img
                                        src={Image}
                                        className="absolute bottom-1 -right-32 scale-150 opacity-85"
                                        alt="Image"
                                    />

                                </div>
                            </div>
                        </SwiperSlide>


                        <SwiperSlide>
                            <div className="w-full h-full flex justify-center items-center">
                                <div className="w-full h-full bg-zinc-50 text-cyan-950 p-4 rounded-2xl relative overflow-hidden">

                                    <div className="absolute bottom-6 z-10">
                                        <RiCalendarFill />
                                        <div className="w-fit mt-2">
                                            <h3 className="text-4xl font-semibold">04</h3>
                                            <p className="text-sm text-center tracking-wide -mt-2">
                                                April'26
                                            </p>
                                        </div>
                                        <p className="text-xl text-zinc-500 leading-none font-normal mt-1">
                                            From 04<sup>th</sup> April 2026 onwards to 36 hours. Save the date — innovation begins here.
                                        </p>
                                    </div>

                                    <img
                                        src={Calender}
                                        className="absolute hidden -bottom-20 -right-24 scale-90 opacity-85"
                                        alt="Image"
                                    />

                                </div>
                            </div>
                        </SwiperSlide>

                        <SwiperSlide>
                            <div className="w-full h-full flex justify-center items-center">
                                <div className="w-full h-full bg-zinc-50 text-cyan-950 p-4 rounded-2xl relative overflow-hidden">

                                    <div
                                        className="min-h-full p-4 z-10 flex flex-col justify-between"
                                    >
                                        <div>
                                            <RiMapPinFill />
                                            <div
                                                className=" mt-2"
                                            >
                                                <h3
                                                    className="text-4xl font-semibold"
                                                >
                                                    TIT & Science
                                                </h3>
                                                <p
                                                    className="text-sm tracking-wide -mt-1"
                                                >Bhopal, Madhya Pradesh</p>
                                            </div>
                                            <p
                                                className="text-sm text-zinc-500 leading-none font-normal mt-1"
                                            >
                                                Technocrats Institute Of Technology & Science, Anand Nagar, Bhopal - 462021, Madhya Pradesh, India
                                            </p>
                                        </div>

                                        <Link
                                            to="https://www.google.com/maps/search/technocrats+institute+of+technology/@23.2299495,77.5117099,12z?entry=ttu&g_ep=EgoyMDI2MDIxMC4wIKXMDSoASAFQAw%3D%3D"
                                            className="w-fit z-10 bg-cyan-800 border border-cyan-300 hover:bg-cyan-700 text-sm text-slate-50 tracking-normal rounded-full px-4 py-2 flex justify-center items-center gap-2"
                                            target="_blank"
                                        >
                                            Open Map <RiArrowRightUpLine />
                                        </Link>

                                    </div>
                                    <div
                                        className='absolute bottom-0'
                                    >
                                        <img
                                            src={CollegeImage}
                                            alt="Technocrats Institute of Technology & Science, Bhopal"
                                            className=" opacity-50 scale-120"
                                            draggable="false"
                                        />
                                    </div>

                                </div>
                            </div>
                        </SwiperSlide>

                        <SwiperSlide>
                            <div className="w-full h-full flex justify-center items-center">
                                <div className="w-full h-full bg-zinc-50 text-cyan-950 p-4 rounded-2xl relative overflow-hidden">

                                    <div
                                        className="absolute z-10"
                                    >
                                        <RiHotelBedFill />
                                        <div
                                            className="w-fit mt-2"
                                        >
                                            <h3
                                                className="text-4xl leading-none font-semibold"
                                            >Food & Accommodation</h3>
                                            <p
                                                className="text-sm leading-none tracking-wide mt-1"
                                            >Stay comfortably, build confidently.</p>
                                        </div>
                                        <p
                                            className="text-xs text-zinc-400 leading-3 font-normal mt-2"
                                        >
                                            Comfortable accommodation and nutritious meals will be provided for all participants throughout the 3-day hackathon. Focus on building, not logistics — we’ve got you covered.
                                        </p>

                                    </div>

                                </div>
                            </div>
                        </SwiperSlide>

                        <SwiperSlide>
                            <div className="w-full h-full flex justify-center items-center">

                                <div className="w-full h-full bg-zinc-50 text-cyan-950 p-4 rounded-2xl relative overflow-hidden flex justify-center items-center">

                                    <div className="flex flex-col gap-8">

                                        <Card
                                            title="Registration Deadline"
                                            description={<>Registration will be closed on <strong>31 March'26</strong></>}
                                            date="31"
                                            super="st"
                                            month="March"
                                        />

                                        <Card
                                            title="Problem Statement"
                                            description="Problem statements will be released after the inaugration."
                                            date="04"
                                            super="th"
                                            month="April"
                                        />

                                        <Card
                                            title="Prize Distribution"
                                            description="Prize distribution will take place after the hackathon"
                                            date="07"
                                            super="th"
                                            month="April"
                                        />

                                    </div>

                                </div>

                            </div>
                        </SwiperSlide>


                        <SwiperSlide>
                            <div className="w-full h-full flex justify-center items-center">
                                <div
                                    className="w-full h-full bg-zinc-50 text-cyan-950 px-4 rounded-2xl relative overflow-hidden"
                                >
                                    <div
                                        className="absolute bottom-8 z-10 text-cyan-950"
                                    >
                                        <RiDoubleQuotesL size={36} />
                                        <h3
                                            className="text-xl leading-none tracking-normal font-semibold mt-4"
                                        >
                                            Join us for an unforgettable 36-hour journey of innovation, collaboration, and creativity. Mark the date, gather your team, and get ready to build something impactful.
                                        </h3>


                                    </div>
                                </div>

                            </div>
                        </SwiperSlide>


                        {/* 👉 Repeat same wrapper pattern for remaining slides */}

                    </Swiper>
                </div>

                <p
                    className="md:hidden w-full text-center text-xs text-slate-600 mt-5"
                >
                    Swipe cards to check more details
                </p>


            </div>
        </>
    )
}