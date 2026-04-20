import { CheckCircle2, Clock } from "lucide-react";

interface TimelineItemProps {
  phase: string;
  title: string;
  description: string;
  duration: string;
  icon: any;
}

function TimelineItem({ phase, title, description, duration, icon: Icon }: TimelineItemProps) {
  return (
    <div className="relative pl-8 sm:pl-32 py-8 border-l-2 border-gray-200 last:border-l-0">
      <div className="absolute left-0 sm:left-0 flex items-center justify-center w-16 h-16 -ml-8 rounded-full bg-accent-100 border-4 border-white shadow-lg z-10">
        <Icon className="h-8 w-8 text-accent-600" />
      </div>

      <div className="absolute left-0 sm:left-16 top-12 w-12 h-0.5 bg-gray-200" />

      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-700 mb-2 sm:mb-0">
            {phase}
          </span>
          <span className="inline-flex items-center text-gray-500 text-sm">
            <Clock className="h-4 w-4 mr-1.5" />
            {duration}
          </span>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

export default function Timeline() {
  const timelineItems = [
    {
      phase: "第一阶段",
      title: "基础技能入门",
      description: "从Excel和SQL开始，掌握数据分析的基础工具和思维方式，学习数据清洗、数据处理和基础统计分析。",
      duration: "8周",
      icon: CheckCircle2,
    },
    {
      phase: "第二阶段",
      title: "Python编程与数据处理",
      description: "深入学习Python编程，掌握NumPy、Pandas等核心库，能够高效处理和分析大规模数据集。",
      duration: "6周",
      icon: CheckCircle2,
    },
    {
      phase: "第三阶段",
      title: "数据可视化与故事讲述",
      description: "学习使用Matplotlib、Seaborn、Tableau等工具制作专业的数据可视化，掌握数据讲故事的技巧。",
      duration: "4周",
      icon: CheckCircle2,
    },
    {
      phase: "第四阶段",
      title: "机器学习与实战项目",
      description: "学习机器学习基础算法，完成2-3个真实企业项目，积累实战经验，打造专业作品集。",
      duration: "6周",
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
            学习路径
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            系统的6个月学习计划，从零基础到数据分析师
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-8 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-200 via-accent-200 to-primary-200" />

          {timelineItems.map((item, index) => (
            <TimelineItem key={index} {...item} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 px-6 py-3 bg-accent-50 rounded-xl border border-accent-200">
            <CheckCircle2 className="h-5 w-5 text-accent-600" />
            <span className="text-accent-700 font-medium">
              总时长：6个月，每周10-15小时学习时间
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
