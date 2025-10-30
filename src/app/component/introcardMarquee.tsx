

// export default function Marquee () {
//     return <>
//     <div className="wrapper ">
//       <div className="mt">
//         <div className="mtt">
//           <p>Nike</p>
//           <p>Apple</p>
//           <p>Samsung</p>
//           <p>Google</p>
//           <p>Adidas</p>
//           <p>Coogle</p>
//           <p>ctrus</p>
//           <p aria-hidden='true'>Nike</p>
//           <p aria-hidden='true'>Apple</p>
//           <p aria-hidden='true'>Samsung</p>
//           <p aria-hidden='true'>Google</p>
//           <p aria-hidden='true'>Adidas</p>
//           <p aria-hidden='true'>Coogle</p>
//           <p aria-hidden='true'>ctrus</p>
//         </div>
//       </div>
//     </div>
//   </>
// }


import { cn } from "@/lib/utils";
import { Marquee } from "@/components/magicui/marquee";
import IntroCard from "./introCard";



export default function IntroCardMarquee() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
      <Marquee pauseOnHover className="[--duration:60s] z-0">
        <IntroCard />
        <IntroCard />
        <IntroCard />
        <IntroCard />
        <IntroCard />
        <IntroCard />
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
    </div>
  );
}


