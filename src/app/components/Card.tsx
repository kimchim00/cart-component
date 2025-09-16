import Image from "next/image";
import { toFarsiNumber } from "../utils/number";

type CardProps = {
  title: string;
  teacher: string;
  teacherImage?: string;
  description?: string;
  duration: string;
  rating?: number;
  students?: string;
  studentAvatars?: string[];
  price: string;
  discountPrice?: string;
  level?: string;
  isSpecial?: boolean;
  isPreSale?: boolean;
  image: string;
  variant?: "large" | "small"; 
};

export default function Card({
  title,
  teacher,
  teacherImage,
  description,
  duration,
  rating,
  students,
  studentAvatars,
  price,
  discountPrice,
  level,
  isSpecial = false,
  isPreSale = false,
  image,
  variant = "large",
}: CardProps) {
  if (variant === "small") {
  return (
    <div
      className="[font-family:var(--font-vazirmatn)] bg-white rounded-xl shadow-xl 
                 overflow-hidden transition hover:shadow-lg p-3  h-35 flex items-center gap-3"
    >
 
      <div className="relative w-20 h-20 rounded-md overflow-hidden flex-shrink-0">
        <Image src={image} alt={title} fill className="object-cover" />
        {isSpecial && (
          <span className="absolute top-1 right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-[10px] px-2 py-[2px] rounded-full shadow">
            ویژه
          </span>
        )}
        {isPreSale && (
          <span className="absolute bottom-1 left-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-[10px] px-2 py-[2px] rounded-full shadow">
            پیش فروش
          </span>
        )}
      </div>

 
      <div className="flex flex-col justify-between flex-1 h-full py-1 overflow-hidden">
    
        {teacherImage && (
          <div className="flex items-center gap-2">
            <Image
              src={teacherImage}
              alt={teacher}
              width={20}
              height={20}
              className="rounded-full"
            />
            <span className="text-xs text-gray-600 truncate">{teacher}</span>
          </div>
        )}

        {/* عنوان */}
        <h3 className="text-sm font-bold truncate">{title}</h3>

        {/* توضیح کوتاه (یک خط) */}
        {description && (
          <p className="text-[10px] text-gray-400 line-clamp-1">{description}</p>
        )}

        {/* اطلاعات */}
        <div className="flex items-center justify-between text-[11px] text-gray-600">
          <span>⏱ {toFarsiNumber(duration)}</span>
          {rating && <span>⭐ {toFarsiNumber(rating)}</span>}
        </div>

        {/* قیمت */}
        <div className="flex justify-between items-center">
          {level && (
            <span className="text-orange-400 text-[11px] border px-2 py-[1px] rounded-md">
              {level}
            </span>
          )}
          <div className="flex flex-col text-right">
            {discountPrice && (
              <span className="line-through text-gray-400 text-[11px]">
                {toFarsiNumber(price)} تومان
              </span>
            )}
            <span className="text-indigo-600 font-extrabold text-sm">
              {toFarsiNumber(discountPrice || price)} تومان
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}


  return (
    <div className="[font-family:var(--font-vazirmatn)] bg-white rounded-xl shadow-xl overflow-hidden transition hover:shadow-lg p-4  w-90">
    
      <div className="relative w-full h-48 rounded-sm overflow-hidden ">
        <Image src={image} alt={title} fill className="object-fill" />
        {isSpecial && (
          <span className="absolute top-2 right-2 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs px-3 py-1 rounded-full shadow">
            فروش ویژه
          </span>
        )}
        {isPreSale && (
          <span className="absolute top-2 left-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs px-3 py-1 rounded-full shadow">
            پیش فروش
          </span>
        )}
      </div>

 
      <div className="p-4">
      
        {teacherImage && (
          <div className="flex items-center gap-2 mb-2">
            <Image
              src={teacherImage}
              alt={teacher}
              width={28}
              height={28}
              className="rounded-full"
            />
            <span className="text-sm text-gray-600">{teacher}</span>
          </div>
        )}

        <h3 className="text-lg font-bold mb-1">{title}</h3>
        {description && (
          <p className="text-xs text-gray-400 mb-3 line-clamp-2">{description}</p>
        )}

        <div className="flex items-center gap-8 text-xs text-gray-600 mb-3">
          <span>⏱ {toFarsiNumber(duration)}</span>
          {rating && <span>⭐ {toFarsiNumber(rating)}</span>}
        </div>

        {students && studentAvatars && (
          <div className="flex items-center">
            <span className="ml-4 text-gray-600 text-xs">
              {toFarsiNumber(students)} دانشجو
            </span>
            <div className="flex -space-x-2">
              {studentAvatars.map((avatar, i) => (
                <Image
                  key={i}
                  src={avatar}
                  alt="student"
                  width={18}
                  height={18}
                  className="rounded-full border border-gray-300 object-cover"
                />
              ))}
            </div>
          </div>
        )}
        <div className="pb-2 border-b border-gray-300"></div>

        <div className="pt-4 flex justify-between items-center">
          {level && (
            <span className="text-orange-400 text-sm border px-3 py-1 rounded-lg">
              {level}
            </span>
          )}
          <div className="flex flex-col">
            {discountPrice && (
              <span className="line-through text-gray-400 text-sm">
                {toFarsiNumber(price)} تومان
              </span>
            )}
            <span className="text-indigo-600 font-extrabold text-lg">
              {toFarsiNumber(discountPrice || price)} تومان
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
