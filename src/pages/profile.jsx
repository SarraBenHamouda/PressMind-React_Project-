import { Avatar, Typography, Button } from "@material-tailwind/react";
import {
  MapPinIcon,
  BriefcaseIcon,
  BuildingLibraryIcon,
} from "@heroicons/react/24/solid";
import { Footer } from "@/widgets/layout";

export function Profile() {
  return (
    <>
      {/* Banner */}
      <section className="relative block h-[50vh]">
        <div className="bg-profile-background absolute top-0 h-full w-full bg-[url('/img/background-3.png')] bg-cover bg-center scale-105" />
        <div className="absolute top-0 h-full w-full bg-black/60 bg-cover bg-center" />
      </section>

      {/* Profile Info */}
      <section className="relative bg-white py-16">
        <div className="relative mb-6 -mt-40 flex w-full px-4 min-w-0 flex-col break-words bg-white">
          <div className="container mx-auto">
            <div className="flex flex-col lg:flex-row justify-between">
              <div className="relative flex gap-6 items-start">
                <div className="-mt-20 w-40">
                  <Avatar
                    src="/img/team-5.png"
                    alt="Profile picture"
                    variant="circular"
                    className="h-full w-full"
                  />
                </div>
                <div className="flex flex-col mt-2">
                  <Typography variant="h4" color="blue-gray">
                    Clara Johnson
                  </Typography>
                  <Typography variant="paragraph" color="gray" className="!mt-0 font-normal">
                    clara@mail.com
                  </Typography>
                  <Typography variant="small" className="mt-2 text-gray-500">
                    Investigative Journalist & Data Science Enthusiast
                  </Typography>
                </div>
              </div>

              <div className="mt-10 mb-10 flex lg:flex-col justify-between items-center lg:justify-end lg:mb-0 lg:px-4 flex-wrap lg:-mt-5">
                <Button className="bg-gray-900 w-fit lg:ml-auto">Connect</Button>
                <div className="flex justify-start py-4 pt-8 lg:pt-4">
                  <div className="mr-4 p-3 text-center">
                    <Typography variant="lead" color="blue-gray" className="font-bold uppercase">
                      22
                    </Typography>
                    <Typography variant="small" className="font-normal text-blue-gray-500">
                      Friends
                    </Typography>
                  </div>
                  <div className="mr-4 p-3 text-center">
                    <Typography variant="lead" color="blue-gray" className="font-bold uppercase">
                      10
                    </Typography>
                    <Typography variant="small" className="font-normal text-blue-gray-500">
                      Photos
                    </Typography>
                  </div>
                  <div className="p-3 text-center lg:mr-4">
                    <Typography variant="lead" color="blue-gray" className="font-bold uppercase">
                      89
                    </Typography>
                    <Typography variant="small" className="font-normal text-blue-gray-500">
                      Comments
                    </Typography>
                  </div>
                </div>
              </div>
            </div>

            {/* Location / Work / Education */}
            <div className="-mt-4 container space-y-2">
              <div className="flex items-center gap-2">
                <MapPinIcon className="-mt-px h-4 w-4 text-blue-gray-500" />
                <Typography className="font-medium text-blue-gray-500">New York, USA</Typography>
              </div>
              <div className="flex items-center gap-2">
                <BriefcaseIcon className="-mt-px h-4 w-4 text-blue-gray-500" />
                <Typography className="font-medium text-blue-gray-500">
                  Investigative Journalist
                </Typography>
              </div>
              <div className="flex items-center gap-2">
                <BuildingLibraryIcon className="-mt-px h-4 w-4 text-blue-gray-500" />
                <Typography className="font-medium text-blue-gray-500">
                  Columbia University
                </Typography>
              </div>
            </div>

            {/* About / Bio */}
            <div className="my-10 py-6">
              <Typography variant="h5" className="mb-4 font-bold">
                About Clara
              </Typography>
              <Typography className="mb-6 font-normal text-blue-gray-500">
                Clara Johnson is passionate about uncovering the truth behind complex news stories. With a combination of investigative skills and AI tools,
                she ensures accurate information reaches the public. Over the past few years, Clara has worked on multiple high-profile cases, 
                developing expertise in fact-checking, data analysis, and digital journalism.
              </Typography>

              {/* Skills / Expertise */}
              <Typography variant="h6" className="mb-2 font-semibold">Skills & Expertise:</Typography>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-gray-200 rounded-full text-sm">Fact-checking</span>
                <span className="px-3 py-1 bg-gray-200 rounded-full text-sm">Data Analysis</span>
                <span className="px-3 py-1 bg-gray-200 rounded-full text-sm">Investigative Reporting</span>
                <span className="px-3 py-1 bg-gray-200 rounded-full text-sm">AI Tools</span>
              </div>

              {/* Achievements / Highlights */}
              <Typography variant="h6" className="mb-2 font-semibold">Achievements:</Typography>
              <ul className="list-disc list-inside mb-6 text-blue-gray-500">
                <li>Exposed multiple high-profile fake news campaigns</li>
                <li>Published investigative reports in major media outlets</li>
                <li>Conducted workshops on media literacy and AI verification</li>
              </ul>

              {/* Hobbies / Interests */}
              <Typography variant="h6" className="mb-2 font-semibold">Interests:</Typography>
              <Typography className="mb-6 text-blue-gray-500">
                Clara enjoys exploring the intersection of technology and journalism, reading historical biographies, and mentoring aspiring journalists.
              </Typography>

              <Button variant="text">Show more</Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Profile;
