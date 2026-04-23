import { Link } from "react-router-dom";
import Timeline from "@/components/Timeline";
import CourseCard, { courseData } from "@/components/CourseCard";
import { CheckCircle2, Users, Award, Clock, DollarSign, BookOpen, Code, BrainCircuit, BarChart3 } from "lucide-react";

export default function Courses() {
  const pricingPlans = [
    {
      name: "基础班",
      price: "¥3,999",
      period: "3个月",
      features: [
        "10个实战项目视频",
        "在线答疑",
        "学习社群",
        "代码资料下载",
        "项目指导",
      ],
      popular: false,
    },
    {
      name: "就业班",
      price: "¥6,999",
      period: "3个月",
      features: [
        "10个实战项目视频",
        "1对1导师指导",
        "就业推荐服务",
        "简历优化",
        "模拟面试",
        "作品集指导",
        "终身学习权限",
      ],
      popular: true,
    },
  ];

  const instructors = [
    {
      name: "王老师",
      role: "资深数据科学家",
      company: "前阿里巴巴",
      bio: "10年数据分析经验，曾主导多个大型数据项目，擅长机器学习和数据可视化。",
      avatar: "https://i.pravatar.cc/150?img=4",
    },
    {
      name: "李老师",
      role: "数据分析专家",
      company: "前腾讯",
      bio: "8年数据分析经验，精通SQL、Python、Tableau，拥有丰富的实战教学经验。",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    {
      name: "张老师",
      role: "商业分析师",
      company: "前字节跳动",
      bio: "7年商业分析经验，擅长数据驱动决策，曾帮助多个业务部门实现数据化转型。",
      avatar: "https://i.pravatar.cc/150?img=6",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-24 bg-gradient-to-br from-primary-900 to-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
              Python数据分析实战训练营
            </h1>
            <p className="text-xl text-primary-200 max-w-3xl mx-auto">
              10个实战项目，3个月系统学习，从零基础到数据分析师的完整路径
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-4">
              10个实战项目
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              从数据清洗到机器学习，全面覆盖数据分析核心技能
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courseData.map((course, index) => (
              <CourseCard key={index} {...course} />
            ))}
          </div>
        </div>
      </section>

      <Timeline />

      <section className="py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {
              [
                { icon: CheckCircle2, title: "10个实战项目", desc: "涵盖数据分析全流程" },
                { icon: Code, title: "Python实战", desc: "掌握pandas、numpy等核心库" },
                { icon: BrainCircuit, title: "机器学习", desc: "K-Means聚类与分类建模" },
                { icon: BarChart3, title: "数据可视化", desc: "Matplotlib、Seaborn实战" },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <div className="flex justify-center mb-4">
                      <div className="p-4 bg-accent-100 rounded-xl">
                        <Icon className="h-8 w-8 text-accent-600" />
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                );
              })
            }
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-4">
              专业导师团队
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              来自一线互联网公司的资深专家，拥有丰富的实战经验
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {instructors.map((instructor, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow duration-300">
                <img
                  src={instructor.avatar}
                  alt={instructor.name}
                  className="w-24 h-24 rounded-full mx-auto mb-6 border-4 border-accent-200"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-1">{instructor.name}</h3>
                <p className="text-accent-600 font-medium mb-1">{instructor.role}</p>
                <p className="text-gray-500 text-sm mb-4">{instructor.company}</p>
                <p className="text-gray-600">{instructor.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-gradient-to-br from-primary-50 to-accent-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-4">
              课程价格
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              灵活的价格方案，满足不同需求
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-3xl p-8 transition-all duration-300 ${
                  plan.popular
                    ? "bg-white shadow-2xl border-2 border-primary-300 scale-105"
                    : "bg-white shadow-lg border border-gray-200"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-accent-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                      最受欢迎
                    </span>
                  </div>
                )}

                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="flex items-baseline mb-6">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-500 ml-2">/ {plan.period}</span>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-accent-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/about"
                  className={`block w-full py-4 text-center font-semibold rounded-xl transition-all duration-300 ${
                    plan.popular
                      ? "bg-primary-800 hover:bg-primary-900 text-white hover:shadow-xl hover:-translate-y-1"
                      : "bg-gray-100 hover:bg-gray-200 text-gray-900"
                  }`}
                >
                  立即报名
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-gradient-to-br from-primary-900 to-primary-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-6">
            准备好成为Python数据分析专家了吗？
          </h2>
          <p className="text-xl text-primary-200 mb-10 max-w-2xl mx-auto">
            加入我们的Python数据分析实战训练营，通过10个真实项目，3个月快速掌握数据分析核心技能
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/about"
              className="px-8 py-4 bg-accent-500 hover:bg-accent-600 text-white text-lg font-semibold rounded-xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              立即报名
            </Link>
            <Link
              to="/"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white text-lg font-semibold rounded-xl border-2 border-white/30 transition-all duration-300"
            >
              返回首页
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
