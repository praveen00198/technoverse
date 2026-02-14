export default function DetailCards({ title, description }){
    return(
        <div
            className="w-80 h-84 bg-slate-300 rounded-2xl"
        >
            <h3
                className="text-xl text-cyan-950 font-semibold leading-none"
            >
                { title }
            </h3>

            <p
                className="text-xs text-slate-400 font-normal leading-none"
            >
                { description }
            </p>
        </div>
    );
};