import { Link } from "react-router-dom";
import Hero from "@/components/Hero";
import CourseCard, { courseData } from "@/components/CourseCard";
import Testimonial from "@/components/Testimonial";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />

      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
              课程体系
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              系统的课程设计，从基础到进阶，全面覆盖数据分析所需技能
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courseData.map((course, index) => (
              <CourseCard key={index} {...course} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/courses"
              className="inline-flex items-center px-8 py-4 bg-primary-800 hover:bg-primary-900 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              查看完整课程大纲
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      <Testimonial />

      <section className="py-20 lg:py-32 bg-gradient-to-br from-accent-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-6">
            准备好开始了吗？
          </h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            加入我们的数据分析训练营，开启你的数据职业之路
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/courses"
              className="px-8 py-4 bg-primary-800 hover:bg-primary-900 text-white text-lg font-semibold rounded-xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              立即报名
            </Link>
            <Link
              to="/about"
              className="px-8 py-4 bg-white hover:bg-gray-50 text-primary-800 text-lg font-semibold rounded-xl border-2 border-primary-800 transition-all duration-300 hover:shadow-lg"
            >
              了解更多
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}