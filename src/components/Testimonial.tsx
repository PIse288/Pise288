import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

interface TestimonialType {
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

const testimonials: TestimonialType[] = [
  {
    name: "张明",
    role: "数据分析师",
    company: "腾讯",
    content: "从零基础到成功入职腾讯，训练营的课程非常系统，导师很专业，实战项目让我在面试中脱颖而出。强烈推荐给想转行做数据分析的朋友们！",
    avatar: "https://i.pravatar.cc/150?img=1",
  },
  {
    name: "李红",
    role: "商业分析师",
    company: "阿里巴巴",
    content: "作为产品经理转行做数据分析，训练营帮我建立了完整的知识体系，从Excel到Python再到机器学习，每一步都很扎实。现在的工作让我很满意！",
    avatar: "https://i.pravatar.cc/150?img=2",
  },
  {
    name: "王强",
    role: "数据科学家",
    company: "字节跳动",
    content: "训练营的实战项目非常有价值，让我在毕业前就积累了真实的项目经验。导师的1对1指导让我少走了很多弯路，非常感谢！",
    avatar: "https://i.pravatar.cc/150?img=3",
  },
];

export default function Testimonial() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const testimonial = testimonials[current];

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-primary-900 to-primary-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            学员评价
          </h2>
          <p className="text-xl text-primary-200 max-w-2xl mx-auto">
            听听我们的学员怎么说
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <div
              className="transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              <div className="flex">
                {testimonials.map((t, index) => (
                  <div key={index} className="min-w-full px-4">
                    <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl">
                      <div className="flex items-start space-x-1">
                        <Quote className="h-8 w-8 text-accent-500 opacity-50" />
                      </div>
                      <p className="text-xl sm:text-2xl text-gray-700 leading-relaxed mt-6 mb-8">
                        "{t.content}"
                      </p>
                      <div className="flex items-center space-x-4">
                        <img
                          src={t.avatar}
                          alt={t.name}
                          className="w-16 h-16 rounded-full border-4 border-accent-200"
                        />
                        <div>
                          <h4 className="text-lg font-bold text-gray-900">{t.name}</h4>
                          <p className="text-gray-600">{t.role} @ {t.company}</p>
                        </div>
                        <div className="ml-auto flex items-center space-x-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-center items-center mt-8 space-x-4">
            <button
              onClick={prev}
              className="p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors duration-200"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === current
                      ? "bg-accent-500 w-8"
                      : "bg-white/30 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors duration-200"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
          </div>
      </div>
    </section>
  );
}
