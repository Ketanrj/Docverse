type Props = {
    height?: string;
    width?: string;
}

function Logo({width='34', height='34'}: Props) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width={width} height={height}
            viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            className="lucide lucide-file-docs">
            <defs>
                <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                    <feDropShadow dx="0" dy="0.5" stdDeviation="1" floodColor="#000" floodOpacity="0.25" />
                </filter>
            </defs>
            <g filter="url(#shadow)">
                <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" fill="#1f2429" stroke="#1f2429" />
                <path d="M14 2v4a2 2 0 0 0 2 2h4" fill="#1f2429" stroke="#1f2429" />
                <line x1="7" y1="10" x2="17" y2="10" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <line x1="7" y1="14" x2="17" y2="14" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <line x1="7" y1="18" x2="13" y2="18" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </g>
        </svg>
    )
}

export default Logo