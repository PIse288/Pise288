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
      phase: "第1周",
      title: "项目1：数据清洗与基础统计",
      description: "学习使用pandas进行数据清洗、去重、异常值处理，以及基础统计分析。",
      duration: "1周",
      icon: CheckCircle2,
    },
    {
      phase: "第2周",
      title: "项目2：时间序列分析",
      description: "掌握pandas时间格式转换、重采样，以及按周、按月聚合分析。",
      duration: "1周",
      icon: CheckCircle2,
    },
    {
      phase: "第3周",
      title: "项目3：多表关联与宽表构建",
      description: "学习pandas多表merge关联，以及通过groupby构建宽表。",
      duration: "1周",
      icon: CheckCircle2,
    },
    {
      phase: "第4周",
      title: "项目4：购物车分析",
      description: "分析购物车加购、转化、品类分布等核心指标。",
      duration: "1周",
      icon: CheckCircle2,
    },
    {
      phase: "第5周",
      title: "项目5：特征工程与相关性分析",
      description: "学习特征构造、数据标准化，以及特征相关性分析。",
      duration: "1周",
      icon: CheckCircle2,
    },
    {
      phase: "第6周",
      title: "项目6：RFM用户价值分群",
      description: "使用RFM模型和K-Means聚类进行用户价值分群。",
      duration: "1周",
      icon: CheckCircle2,
    },
    {
      phase: "第7周",
      title: "项目7：购物车商品搭配聚类",
      description: "通过K-Means聚类分析购物车商品搭配规律。",
      duration: "1周",
      icon: CheckCircle2,
    },
    {
      phase: "第8周",
      title: "项目8：监督分类建模",
      description: "使用逻辑回归模型预测用户分群。",
      duration: "1周",
      icon: CheckCircle2,
    },
    {
      phase: "第9周",
      title: "项目9：全流程自动化分析",
      description: "封装函数实现一键运行整套分析流程。",
      duration: "1周",
      icon: CheckCircle2,
    },
    {
      phase: "第10周",
      title: "项目10：全流程闭环分析",
      description: "整合所有项目，构建完整的电商数据分析闭环。",
      duration: "1周",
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
            3个月10个项目，从零基础到Python数据分析专家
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
              总时长：3个月，每周10-15小时学习时间
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
