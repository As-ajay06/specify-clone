
import Container from "./component/container";
import Navbar from "./component/navbar";


import { FaArrowCircleRight } from "react-icons/fa";
import { Button } from "@/components/ui/button"
import Header from "./component/header";
import MarqueeDemo from "./component/marqueeDemo";
import Card from "./component/card";
import FeatureCard from "./component/featureCard";
import IntroCardMarquee from "./component/introcardMarquee";
import LastFooterCard from "./component/lastFooter";
import Footer from "./component/footer";



export default function Home() {
  return (
    <div>
      <Container>
        <Navbar />
        {/* badge componenet */}
        <div className="flex flex-1 justify-center mt-16">
          <Button className="text-zinc-950 ring-1 rounded-full bg-white hover:text-zinc-100 duration-300 ">
            Saying Goodbye: The End of Specify<FaArrowCircleRight />
          </Button>
        </div>
        <Header />

        <video autoPlay loop>
          <source src="https://framerusercontent.com/assets/jm7WGkaOefOXB61tZjv7cUhEsVE.webm" type="video/mp4"></source>
        </video>
        <br />
      </Container>
      <br />
      <MarqueeDemo />
      <Container>
        <div className="py-20">
          <div className="flex flex-col justify-center items-center">
            <p className="text-zinc-100 text-5xl font-bold max-w-xl mb-10 text-center leading-tight" >Taking design token to the next level</p>
            <p className="text-zinc-300 text-lg font-normal max-w-xl text-center mb-8 tracking-wide">Specify helps you gain control of your design system across teams and products</p>
            <Button size="sm" className="ring-1 ring-zinc-800 shadow-inner hover:bg-zinc-800">Read vision</Button>
          </div>
        </div>
        <div className="hidden xl:block">
          <div className="grid grid-cols-8 gap-12 py-10 " >
            <div className="col-span-3 flex flex-col justify-start pl-2">
              {/* title and paragraph */}
              <div className="pb-8 border-b border-zinc-800">
                <p className="text-sm leading-none font-semibold text-zinc-200 pb-2">Unified Design Language</p>
                <p className="text-sm font-normal text-zinc-400 leading-5 ">
                  Centralize tokens from Figma Styles, Figma Variables, Tokens Studio, or your own JSON file and ensure a consistent design language across all your digital products. Specify supports over 50 token types.
                </p>
              </div>
              <div className="pb-8 mt-6 border-b border-zinc-800">
                <p className="text-sm leading-none font-semibold text-zinc-200 pb-2">Effortless collaboration</p>
                <p className="text-sm font-normal text-zinc-400 leading-5 ">Specify provides a collaborative space where designers can sync design tokens, and developers can seamlessly integrate design tokens into their platform.</p>
              </div>
              <div className="pb-8 mt-6">
                <p className="text-sm leading-none font-semibold text-zinc-200 pb-2">Customizable workflows</p>
                <p className="text-sm font-normal text-zinc-400 leading-5 ">Tailor Specify to fit your team's unique workflow. No matter how specific your design and development processes are, our platform adapts to your needs. </p>
              </div>
            </div>
            {/* todo : try to sink this with letter in the side */}
            <div className="col-span-5 rounded-2xl">
              <video autoPlay loop className="rounded-2xl">
                <source src="https://static.specifyapp.com/framer/2+-Destinations.mp4" type="video/mp4">
                </source>
              </video>
            </div>
          </div>
        </div>
        <div className="block xl:hidden w-full max-w-3xl mx-auto">
          <div className="pb-8 mx-auto  border-zinc-800 text-center flex flex-col justify-center items-center">
            <p className="text-xl leading-none font-semibold text-zinc-200 pb-2 ">Unified Design Language</p>
            <p className="text-sm font-normal text-zinc-400 leading-5 max-w-xl mt-2 mb-10">
              Centralize tokens from Figma Styles, Figma Variables, Tokens Studio, or your own JSON file and ensure a consistent design language across all your digital products. Specify supports over 50 token types.
            </p>
            <div className=" rounded-2xl flex justify-center p-2">
              <video autoPlay loop className="rounded-2xl   w-auto md:max-w-2xl">
                <source src="https://static.specifyapp.com/framer/2+-Destinations.mp4" type="video/mp4">
                </source>
              </video>
            </div>
          </div>
          <div className="pb-8 mx-auto  border-zinc-800 text-center flex flex-col justify-center items-center">
            <p className="text-xl leading-none font-semibold text-zinc-200 pb-2 ">Effortless collaboration</p>
            <p className="text-sm font-normal text-zinc-400 leading-5 max-w-xl mt-2 mb-10">
              Specify provides a collaborative space where designers can sync design tokens, and developers can seamlessly integrate design tokens into their platform.
            </p>
            <div className=" rounded-2xl flex justify-center p-2">
              <video autoPlay loop className="rounded-2xl   w-auto md:max-w-2xl">
                <source src="https://static.specifyapp.com/framer/2+-Destinations.mp4" type="video/mp4">
                </source>
              </video>
            </div>
          </div>
          <div className="pb-8 mx-auto  border-zinc-800 text-center flex flex-col justify-center items-center">
            <p className="text-xl leading-none font-semibold text-zinc-200 pb-2 ">Customizable Workflows</p>
            <p className="text-sm font-normal text-zinc-400 leading-5 max-w-xl mt-2 mb-10">
              Tailor Specify to fit your team's unique workflow. No matter how specific your design and development processes are, our platform adapts to your needs.
            </p>
            <div className=" rounded-2xl flex justify-center p-2">
              <video autoPlay loop className="rounded-2xl   w-auto md:max-w-2xl">
                <source src="https://static.specifyapp.com/framer/2+-Destinations.mp4" type="video/mp4">
                </source>
              </video>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center items-center mb-20">
          <p className="text-zinc-100 text-5xl font-bold max-w-xl mb-10 text-center traking-tight leading-tight" >Easy setup and <br /> instant output</p>
          <p className="text-zinc-300 text-lg font-normal max-w-xl text-center mb-8 tracking-wide">SNothing has been more easy for designers and more customizable for developers</p>
          <Button size="sm" className="ring-1 ring-zinc-800 shadow-inner hover:bg-zinc-800">Watch Video</Button>
        </div>
        <FeatureCard />
        {/* paragraph cards */}
        <div className="grid grid-rows-1 lg:grid-cols-3 gap-12 my-20">
          <div className="row-span-1 lg:col-span-1">
            <div className="pb-8 ">
              <p className="text-sm leading-none font-semibold text-zinc-200 pb-2">Unified Design Language</p>
              <p className="text-sm font-normal text-zinc-400 leading-5 ">
                Centralize tokens from Figma Styles, Figma Variables, Tokens Studio, or your own JSON file and ensure a consistent design language across all your digital products. Specify supports over 50 token types.
              </p>
            </div>
          </div>
          <div className="row-span-1 p-2 lg:p-0 lg:col-span-1">
            <div className="pb-8 ">
              <p className="text-sm leading-none font-semibold text-zinc-200 pb-2">Reduce error margins</p>
              <p className="text-sm font-normal text-zinc-400 leading-5 ">
                Collaboration has never been easier, resulting in less errors and redundant meetings. Any change made is easily transferred and communicated with other teams.
              </p>
            </div>
          </div>
          <div className="row-span-1 p-2 lg:p-0 lg:col-span-1">
            <div className="pb-8 ">
              <p className="text-sm leading-none font-semibold text-zinc-200 pb-2">Automate</p>
              <p className="text-sm font-normal text-zinc-400 leading-5 ">
                Automatically sync, convert, and optimize your design tokens and vectors. Set up automated pull request with our Github integration.
              </p>
            </div>
          </div>
          <div className="row-span-1 p-2 lg:p-0 lg:col-span-1">
            <div className="pb-8 ">
              <p className="text-sm leading-none font-semibold text-zinc-200 pb-2">Save time</p>
              <p className="text-sm font-normal text-zinc-400 leading-5 ">
                Set up once, get benefits instantly. We guarantee time savings for you design and development teams while you keep doing what you’re good at and what you enjoy.
              </p>
            </div>
          </div>
          <div className="row-span-1 p-2 lg:p-0 lg:col-span-1">
            <div className="pb-8 ">
              <p className="text-sm leading-none font-semibold text-zinc-200 pb-2">Prioritize quality</p>
              <p className="text-sm font-normal text-zinc-400 leading-5 ">
                When you’re able to put quality above anything else, it means your processes are well adopted. We can help you to prioritize the quality of your digital products.
              </p>
            </div>
          </div>
          <div className="row-span-1 p-2 lg:p-0 lg:col-span-1">
            <div className="pb-8 ">
              <p className="text-sm leading-none font-semibold text-zinc-200 pb-2">Get the support you need</p>
              <p className="text-sm font-normal text-zinc-400 leading-5 ">
                We're here to help you to get the output you need. Feel free to challenge us if you think your output is not possible to generate!
              </p>
            </div>
          </div>

        </div>

      </Container>
      <div className="relative max-w-7xl mx-auto flex justify-center bg-gradient-to-b from-purple-700/5 overflow-hidden via-indigo-400 border-t border-purple-900 to-violet-900/50 mt-20">
        <div className="absolute h-50 bg-gradient-to-b from-[#141617] from-10% to-transparent inset-x-0 z-0"></div>
        <div className="py-10">
          <div className="flex flex-col justify-center items-center">
            <p className="text-zinc-100 text-5xl font-bold mb-10 text-center leading-tight z-10 opacity-75" > Trusted by products teams</p>
            <p className="text-zinc-300 text-lg font-normal max-w-xl text-center mb-8 tracking-wide z-10">Book your demo and start automating the distribution of your design — your team will love it.</p>
          </div>
          {/* <IntroCardMarquee /> */}
        </div>
      </div>
      <Container>
        <LastFooterCard />
        <Footer />
      </Container>
    </div>
  )
}
