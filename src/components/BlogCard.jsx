import { Link } from "react-router-dom";
import authorPhoto from "../assets/hero-image.png";

export function BlogCard({
  id,
  image,
  category,
  title,
  description,
  author,
  authorAvatar,
  date,
}) {
  const postLink = `/post/${id}`;
  const profileImage = authorAvatar || authorPhoto;

  return (
    <article className="flex flex-col gap-4">
      <Link to={postLink} className="relative h-53 sm:h-90">
        <img
          className="h-full w-full rounded-2xl object-cover"
          src={image}
          alt={title}
        />
      </Link>

      <div className="flex flex-1 flex-col">
        <div className="mb-2 flex">
          <span className="rounded-full bg-green-200 px-3 py-1 text-sm font-semibold text-green-700">
            {category}
          </span>
        </div>

        <Link to={postLink}>
          <h2 className="mb-2 line-clamp-2 text-start text-xl font-bold hover:underline">
            {title}
          </h2>
        </Link>

        <p className="mb-4 line-clamp-3 grow text-sm text-muted-foreground">
          {description}
        </p>

        <div className="flex items-center gap-2 text-sm">
          <img
            className="size-8 shrink-0 rounded-full object-cover"
            src={profileImage}
            alt=""
          />
          <span>{author}</span>
          <span className="mx-2 text-gray-300">|</span>
          <span>{date}</span>
        </div>
      </div>
    </article>
  );
}
