import Card from "../app/components/Card";

export default function Home() {
  return (
    <main className="font-baloo-bhaijaan p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <Card
          title="آموزش شی‌ء گرایی"
          teacher="مهدی عباسی"
          teacherImage="/images/teacher.webp"
          description="لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است."
          duration="13 ساعت و 15 دقیقه"
          rating={3}
          students={"1,320"}
          studentAvatars={[
            "/images/student1.webp",
            "/images/student2.jfif",
            "/images/student3.jpg",
            "/images/student1.webp",
            "/images/student2.jfif",
            "/images/student3.jpg",
            "/images/plus.webp",
          ]}
          price={"8,500,000"}
          discountPrice={"8,000,000"}
          level="پیشرفته"
          isSpecial
          image="/images/course1.png"
          variant="large"
        />

        <Card
          title="آموزش شی‌ء گرایی"
          teacher="مهدی عباسی"
          teacherImage="/images/teacher.webp"
          description="لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است."
          duration="13 ساعت و 15 دقیقه"
          rating={3}
          students={"1,320"}
          studentAvatars={[
            "/images/student1.webp",
            "/images/student2.jfif",
            "/images/student3.jpg",
            "/images/student1.webp",
            "/images/student2.jfif",
            "/images/student3.jpg",
            "/images/plus.webp",
          ]}
          price={"8,500,000"}
          discountPrice={"8,000,000"}
          level="پیشرفته"
          isSpecial
          image="/images/course1.png"
          variant="small"
        />

      </div>
    </main>
  );
}
