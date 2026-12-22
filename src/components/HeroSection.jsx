import heroImage from "../assets/hero-image.png";

export function HeroSection() {
  return (

    <section className="w-full flex flex-col px-4 py-10 xl:px-30 xl:py-15 2xl:px-40 2xl:py-20">
      <div className="w-full mx-auto flex flex-col gap-10 xl:max-w-none xl:flex-row xl:items-center xl:gap-15 2xl:gap-20">

        {/* Hero Text */}
        <div className="flex flex-col gap-4 text-center xl:flex-1 xl:gap-6 xl:text-right">
          <h1 className="text-[40px] font-semibold leading-12 text-[#26231E] xl:text-[52px] xl:leading-15 2xl:text-[64px] 2xl:leading-[1.2]">
            Stay Informed, Stay Inspired
          </h1>

          <p className="text-base font-medium leading-6 text-[#75716B] 2xl:text-lg 2xl:leading-7">
            Discover a World of Knowledge at Your Fingertips. Your Daily Dose of Inspiration and Information.
          </p>
        </div>

        {/* Hero Image */}
        <div className="relative h-117.5 w-full shrink-0 overflow-hidden rounded-2xl bg-white xl:h-132.25 xl:w-96.5 2xl:h-140 2xl:w-102.5">
          <img
            alt="A man with a cat on his shoulder in an autumn forest"
            className="size-full object-cover"
            src={heroImage}
          />
          <div className="absolute inset-0 bg-[rgba(190,187,177,0.25)]"></div>
        </div>

        {/* Author */}
        <div className="flex flex-col gap-3 font-medium text-[#75716B] xl:flex-1 2xl:gap-5">
          <div className="flex flex-col gap-1">
            <p className="text-xs leading-5 2xl:text-sm">-Author</p>
            <h2 className="text-2xl font-semibold leading-8 text-[#43403B] 2xl:text-3xl">
              Thompson P.
            </h2>
          </div>

          <div className="flex flex-col gap-6 text-base leading-6 2xl:gap-7 2xl:text-lg 2xl:leading-7">
            <p>
              I am a pet enthusiast and freelance writer who specializes in animal behavior and care. With a deep love for cats, I enjoy sharing insights on feline companionship and wellness.
            </p>

            <p>
              When I'm not writing, I spend time volunteering at my local animal shelter, helping cats find loving homes.
            </p>
          </div>
        </div>

      </div>
    </section>

  );
}