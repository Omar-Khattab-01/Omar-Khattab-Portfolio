// Abstract covers, not screenshots. The lines, schedules and documents are illustrative.
function Network() {
  return (
    <g>
      <defs>
        <pattern id="streets" width="61" height="48" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)">
          <rect width="61" height="48" fill="#101f46" />
          <path d="M0 0H61V48H0ZM0 17H61M12 17V48M44 0V17M35 17V48" fill="none" stroke="#223764" strokeWidth="1.5" />
        </pattern>
        <linearGradient id="river" x2="1" y2="1">
          <stop stopColor="#3e5dc9" /><stop offset="1" stopColor="#1d3166" />
        </linearGradient>
        <linearGradient id="pass" x2=".4" y2="1">
          <stop stopColor="#95eaff" /><stop offset=".45" stopColor="#398cff" /><stop offset="1" stopColor="#2448dc" />
        </linearGradient>
      </defs>
      <path fill="url(#streets)" d="M0 0H420V190H0Z" />
      <path d="M-10 161Q51 186 113 130T209 92Q258 100 285 46T412 -8L-20 -16Z" fill="url(#river)" />
      <path d="M-10 140Q50 168 105 116T207 77Q251 85 274 33T409 -12" stroke="#89aaff" opacity=".3" strokeWidth="2" fill="none" />
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M-4 199L85 110Q94 101 94 86V58Q94 42 108 42H195Q208 42 218 32L256 -6" stroke="#7b9fff" strokeWidth="5" />
        <path d="M-8 80H40Q51 80 62 91L106 135Q116 145 128 145H264Q277 145 287 135L342 80Q353 69 368 69H430" stroke="#06102b" strokeWidth="12" />
        <path d="M-8 80H40Q51 80 62 91L106 135Q116 145 128 145H264Q277 145 287 135L342 80Q353 69 368 69H430" stroke="#69d9ff" strokeWidth="6" />
        <path d="M149 -10V67Q149 77 159 87L201 129Q219 147 219 164V205M415 178H335Q321 178 310 167L254 111" stroke="#bca5ff" strokeWidth="5" />
        {[[29,80],[76,105],[94,68],[149,42],[149,66],[165,145],[213,145],[320,102],[379,69],[284,141],[360,178]].map(([x,y]) =>
          <circle key={x + "-" + y} cx={x} cy={y} r={x === 149 && y === 42 ? 8 : 5} fill="white" stroke="#0c1a41" strokeWidth="3" />)}
      </g>
      <circle cx="249" cy="86" r="54" fill="#4266fa" opacity=".3" />
      <circle cx="249" cy="86" r="43" fill="url(#pass)" stroke="#b6e0ff" strokeWidth="2" />
      <path d="m230 86 13 13 25-27" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

function Schedule() {
  return (
    <g>
      <defs>
        <linearGradient id="board" x2="1" y2="1">
          <stop stopColor="#41337f" /><stop offset="1" stopColor="#1d1449" />
        </linearGradient>
        <radialGradient id="purple">
          <stop stopColor="#b5abff" /><stop offset=".5" stopColor="#8060fa" /><stop offset="1" stopColor="#442991" />
        </radialGradient>
        <linearGradient id="task"><stop stopColor="#bca4ff" /><stop offset="1" stopColor="#8055ff" /></linearGradient>
      </defs>
      <rect width="420" height="190" fill="url(#purple)" />
      <g transform="translate(68 38) rotate(-9 133 75)">
        <rect x="12" y="12" width="283" height="180" rx="14" fill="#3e2485" stroke="#a386ff" />
        <rect width="283" height="180" rx="14" fill="url(#board)" stroke="#ceb7ff" strokeWidth="1.4" />
        {[16,25,34].map(x => <circle key={x} cx={x} cy="14" r="2.5" fill="#b9a5ff" />)}
        <path d="M0 28H283M72 28V170M111 28V170M150 28V170M189 28V170M228 28V170M267 28V170" stroke="#b6a3fb" opacity=".2" />
        {[0,1,2,3,4].map(n => (
          <g key={n} transform={"translate(14 " + (44 + n * 24) + ")"}>
            <rect width="39" height="5" rx="2.5" fill="#8575ba" />
            <rect x={64 + n * 21} y="-3" width={[71,103,68,48,95][n]} height="12" rx="6" fill={["url(#task)","#6cd1fc","#f9a37e","url(#task)","#98b6ff"][n]} />
          </g>
        ))}
        <path d="M173 39V170" stroke="#ffbb8c" strokeDasharray="3 3" />
        <circle cx="173" cy="36" r="4" fill="#ffbb8c" />
      </g>
      <g transform="translate(272 48) rotate(10)">
        <rect width="85" height="56" rx="9" fill="#b39aff" stroke="#eadbff" />
        <path d="M16 38V28M29 38V17M42 38V22M55 38V10M68 38V19" stroke="#392268" strokeWidth="7" strokeLinecap="round" />
      </g>
    </g>
  );
}

function Retrieval() {
  const nodes = [[32,138],[78,73],[164,21],[274,26],[397,75],[329,102],[260,164],[135,157],[23,24],[345,185],[97,116],[366,20]];
  return (
    <g>
      <defs>
        <radialGradient id="ochre">
          <stop stopColor="#ea8154" /><stop offset="1" stopColor="#552135" />
        </radialGradient>
        <linearGradient id="paper" x2=".1" y2="1">
          <stop stopColor="#fff1d8" /><stop offset="1" stopColor="#fbb897" />
        </linearGradient>
        <linearGradient id="lens" x2=".9" y2=".6">
          <stop stopColor="#feb985" /><stop offset="1" stopColor="#852b34" />
        </linearGradient>
      </defs>
      <rect width="420" height="190" fill="url(#ochre)" />
      <path d="m-10 64 88 9 57 84 125 7 69-62 37-82-92 6-110-5L78 73 32 138l65-22 38 41-98 43M420 158l-91-56 68-27-31-55L301-9M23 24l55 49 19 43M260 164l85 21-16-83 68-27" fill="none" stroke="#ffbf91" opacity=".45" />
      {nodes.map(([x,y],i) => <g key={x}>
        <path d={"M210 96L" + x + " " + y} stroke="#ffddaa" opacity=".6" strokeDasharray="2 5" />
        <circle cx={x} cy={y} r={i % 2 ? 6 : 3} fill="#ffc197" stroke="#ffe3b9" />
      </g>)}
      <g transform="translate(149 37) rotate(-11 50 60)">
        <rect x="-11" y="5" rx="8" width="97" height="115" fill="#b94e42" stroke="#ffb285" />
        <rect rx="8" width="97" height="115" fill="url(#paper)" />
        <path d="M16 20h32" stroke="#683046" strokeWidth="7" strokeLinecap="round" />
        <path d="M15 38h65M15 50h65M15 62h53M15 82h62M15 94h39" stroke="#ae594b" strokeWidth="4" strokeLinecap="round" />
      </g>
      <path d="m270 121 36 32" stroke="#542033" strokeWidth="18" strokeLinecap="round" />
      <circle cx="244" cy="96" r="39" fill="url(#lens)" stroke="#5e2033" strokeWidth="9" />
      <circle cx="244" cy="96" r="35" fill="none" stroke="#ffcc94" strokeWidth="2" />
      <path d="M224 87h40M224 99h40M224 111h21" stroke="#ffdfb2" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

export function ProjectArt({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 420 190" className="cover" aria-hidden="true">
      {id === "gtfs-release-validator" ? <Network /> : id === "project-tracker" ? <Schedule /> : <Retrieval />}
    </svg>
  );
}
