import { Link } from "react-router-dom";
import { CheckCircle2, Users, Award, BarChart3, TrendingUp, Target } from "lucide-react";

export default function About() {
  const successStories = [
    {
      name: "张明",
      role: "Python数据分析师",
      company: "腾讯",
      story: "从传统行业转型到数据分析，通过3个月的Python实战训练，成功入职腾讯。",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    {
      name: "李红",
      role: "商业分析师",
      company: "阿里巴巴",
      story: "作为产品经理，通过学习Python数据分析技能，成功转型为商业分析师。",
      avatar: "https://i.pravatar.cc/150?img=2",
    },
    {
      name: "王强",
      role: "数据科学家",
      company: "字节跳动",
      story: "从零基础开始学习Python，通过10个实战项目积累经验，现在在字节跳动工作。",
      avatar: "https://i.pravatar.cc/150?img=3",
    },
  ];

  const stats = [
    { number: "500+", label: "学员毕业" },
    { number: "95%", label: "就业率" },
    { number: "20+", label: "合作企业" },
    { number: "10+", label: "专业导师" },
  ];

  const teamMembers = [
    {
      name: "陈老师",
      role: "创始人 & Python数据分析专家",
      bio: "前阿里巴巴数据部门负责人，15年数据分析经验，精通Python数据分析和机器学习。",
      avatar: "https://i.pravatar.cc/150?img=7",
    },
    {
      name: "刘老师",
      role: "教学总监",
      bio: "前腾讯数据分析师，拥有丰富的Python教学经验，累计帮助1000+学员成功就业。",
      avatar: "https://i.pravatar.cc/150?img=8",
    },
    {
      name: "赵老师",
      role: "课程研发",
      bio: "前字节跳动数据科学家，专注于Python数据分析课程研发，打造实战型学习内容。",
      avatar: "https://i.pravatar.cc/150?img=9",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-24 bg-gradient-to-br from-primary-900 to-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
              关于Python数据分析实战训练营
            </h1>
            <p className="text-xl text-primary-200 max-w-3xl mx-auto">
              专注于Python数据分析实战培训，通过10个真实项目，3个月快速掌握数据分析核心技能
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-6">
                我们的使命
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                我们相信，Python数据分析能力将成为未来职场的核心竞争力。我们的使命是让更多人能够通过实战项目快速掌握Python数据分析技能，开启数据驱动的职业生涯。
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                通过我们的10个实战项目，学员不仅能够掌握pandas、numpy、matplotlib等核心库，更能够建立数据思维，学会用数据解决实际业务问题。
              </p>

              <div className="space-y-4">
                {
                  [
                    "10个真实实战项目",
                    "Python数据分析全流程",
                    "1对1的导师指导",
                    "完善的就业服务",
                  ].map((item, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle2 className="h-6 w-6 text-accent-500 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))
                }
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: BarChart3, title: "数据驱动", desc: "培养数据思维" },
                { icon: TrendingUp, title: "持续进步", desc: "终身学习支持" },
                { icon: Target, title: "目标导向", desc: "实战项目驱动" },
                { icon: Users, title: "社区成长", desc: "连接优秀人才" },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl p-8 text-center">
                    <div className="flex justify-center mb-4">
                      <div className="p-4 bg-white rounded-xl shadow-md">
                        <Icon className="h-8 w-8 text-primary-700" />
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-gradient-to-br from-accent-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-4">
              我们的数据
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              用数据说话，我们的成就
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-4xl sm:text-5xl font-bold text-primary-800 mb-2">
                  {stat.number}
                </div>
                <div className="text-lg text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-4">
              我们的团队
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              来自一线互联网公司的资深专家
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow duration-300">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-28 h-28 rounded-full mx-auto mb-6 border-4 border-primary-200"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-accent-600 font-medium mb-4">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-4">
              学员成功故事
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              听听我们的学员怎么说
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center space-x-4 mb-6">
                  <img
                    src={story.avatar}
                    alt={story.name}
                    className="w-16 h-16 rounded-full border-3 border-accent-200"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{story.name}</h3>
                    <p className="text-accent-600 font-medium">{story.role} @ {story.company}</p>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">{story.story}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-gradient-to-br from-primary-900 to-primary-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-6">
            联系我们
          </h2>
          <p className="text-xl text-primary-200 mb-10 max-w-2xl mx-auto">
            有任何问题？想要了解更多？我们随时欢迎您的咨询
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { title: "邮箱", value: "contact@data-camp.com" },
              { title: "电话", value: "400-123-4567" },
              { title: "地址", value: "北京市朝阳区科技园区" },
            ].map((item, index) => (
              <div key={index} className="bg-white/10 rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-primary-200">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/courses"
              className="px-8 py-4 bg-accent-500 hover:bg-accent-600 text-white text-lg font-semibold rounded-xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              查看课程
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
