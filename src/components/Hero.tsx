import { Link } from "react-router-dom";
import { BarChart3, Code, Database, BrainCircuit, TrendingUp } from "lucide-react";

export default function Hero() {
  const features = [
    { icon: Code, title: "Python实战", desc: "10个真实项目，边学边练" },
    { icon: Database, title: "数据分析", desc: "掌握pandas、numpy核心技能" },
    { icon: BrainCircuit, title: "机器学习", desc: "K-Means聚类与分类建模" },
    { icon: TrendingUp, title: "业务洞察", desc: "从数据到决策的完整流程" },
  ];

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-50" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-200/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-200/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-slide-up">
            <div className="inline-flex items-center px-4 py-2 bg-accent-50 border border-accent-200 rounded-full">
              <span className="text-accent-700 font-medium text-sm">
                🚀 Python数据分析实战训练营
              </span>
            </div>

            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-gray-900 leading-tight">
                从零基础到
                <span className="text-primary-800"> 数据分析师</span>
              </h1>
              <p className="mt-6 text-xl text-gray-600 leading-relaxed">
                通过10个实战项目，系统学习Python数据分析、数据清洗、可视化、
                机器学习等核心技能，3个月成为实战型数据分析师
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/courses"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary-800 hover:bg-primary-900 text-white text-lg font-semibold rounded-xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                查看项目详情
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center px-8 py-4 bg-white hover:bg-gray-50 text-primary-800 text-lg font-semibold rounded-xl border-2 border-primary-800 transition-all duration-300 hover:shadow-lg"
              >
                了解课程
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-gray-200">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="flex justify-center mb-3">
                      <div className="p-3 bg-primary-100 rounded-lg">
                        <Icon className="h-6 w-6 text-primary-800" />
                      </div>
                    </div>
                    <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">{feature.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="relative bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
              <div className="aspect-square bg-gradient-to-br from-primary-100 to-accent-100 rounded-2xl flex items-center justify-center overflow-hidden">
                <div className="text-center">
                  <Code className="h-24 w-24 text-primary-700 mx-auto mb-4" />
                  <p className="text-2xl font-display font-bold text-primary-800">
                    Python数据分析
                  </p>
                  <p className="text-gray-600 mt-2">10个实战项目，0基础入门</p>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-xl p-4 border border-gray-100">
                <div className="flex items-center space-x-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 border-2 border-white" />
                    ))}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">10+</p>
                    <p className="text-xs text-gray-500">实战项目</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 border border-gray-100">
                <div className="flex items-center space-x-2">
                  <div className="p-2 bg-accent-100 rounded-lg">
                    <BarChart3 className="h-6 w-6 text-accent-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">3个月</p>
                    <p className="text-xs text-gray-500">快速掌握</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
