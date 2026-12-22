import heroImage from "../assets/hero-image.png";

export function HeroSection() {
  return (
    <section className="w-full px-4 py-10 sm:px-8 md:py-14 lg:px-12 lg:py-16 2xl:px-16">
      <div className="mx-auto flex w-full max-w-[82.5rem] flex-col gap-8 xl:grid xl:grid-cols-[minmax(0,1fr)_24rem_minmax(0,1fr)] xl:items-center xl:gap-12 2xl:gap-14">
        <div className="flex flex-col gap-4 text-center xl:text-right">
          <h1 className="text-[2.5rem] font-semibold leading-[1.12] text-[#26231E] sm:text-5xl 2xl:text-6xl">
            <span className="block">Stay</span>
            <span className="block">Informed,</span>
            <span className="block">Stay Inspired</span>
          </h1>
          <p className="mx-auto max-w-lg text-base font-medium leading-6 text-[#75716B] xl:ml-auto xl:mr-0 2xl:text-lg 2xl:leading-7">
            Discover a World of Knowledge at Your Fingertips. Your Daily Dose of
            Inspiration and Information.
          </p>
        </div>

        <div className="relative mx-auto aspect-[0.78] w-full max-w-96 overflow-hidden rounded-2xl bg-white">
          <img
            alt="A man with a cat on his shoulder in an autumn forest"
            className="size-full object-cover"
            src={heroImage}
          />
          <div className="absolute inset-0 bg-[rgba(190,187,177,0.25)]" />
        </div>

        <div className="flex flex-col gap-4 text-left font-medium text-[#75716B] 2xl:gap-5">
          <div className="flex flex-col gap-1">
            <p className="text-xs leading-5 2xl:text-sm">-Author</p>
            <h2 className="text-2xl font-semibold leading-8 text-[#43403B] 2xl:text-3xl">
              Thompson P.
            </h2>
          </div>

          <div className="flex flex-col gap-5 text-base leading-6 2xl:gap-6 2xl:text-lg 2xl:leading-7">
            <p>
              I am a pet enthusiast and freelance writer who specializes in
              animal behavior and care. With a deep love for cats, I enjoy
              sharing insights on feline companionship and wellness.
            </p>
            <p>
              When I'm not writing, I spend time volunteering at my local animal
              shelter, helping cats find loving homes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
