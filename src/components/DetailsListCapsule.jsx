export default function DetailsListCapsule({ title, description, date, month, super:sup } ) {
    return (

            <div className="w-64 h-16 bg-zinc-50 drop-shadow-lg px-2 border border-zinc-200 rounded-md flex justify-between items-center gap-2">
                <div
                    className=""
                >
                    <div
                        className="w-fit flex flex-col items-center justify-center"
                    >
                        <p
                            className="w-full text-md text-cyan-950 text-center font-bold leading-none"
                        >{ date }<sup>{ sup }</sup></p>
                        <p
                            className="w-full text-xs text-slate-700 text-center tracking-tight leading-3"
                        >{ month }</p>
                    </div>
                </div>

                <div className='w-[0.5px] h-6 rounded-md bg-slate-300' />

                <div className="w-full">
                    <p className="text-sm text-cyan-950 font-semibold">{ title }</p>
                    <p className="text-xs text-slate-500 tracking-wide leading-none font-thin">
                        { description }</p>
                </div>
            </div>

    )
}