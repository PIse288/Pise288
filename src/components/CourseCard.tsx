import { Link } from "react-router-dom";
import { BarChart3, Database, FileSpreadsheet, LineChart, BrainCircuit, TrendingUp } from "lucide-react";

interface CourseCardProps {
  icon: any;
  title: string;
  description: string;
  features: string[];
  duration: string;
}

export default function CourseCard({ icon: Icon, title, description, features, duration }: CourseCardProps) {
  return (
    <div className="group bg-white rounded-2xl border border-gray-200 p-8 hover:border-primary-300 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
      <div className="flex items-center justify-between mb-6">
        <div className="p-4 bg-gradient-to-br from-primary-100 to-primary-50 rounded-xl group-hover:from-primary-200 group-hover:to-primary-100 transition-colors duration-300">
          <Icon className="h-8 w-8 text-primary-800" />
        </div>
        <span className="px-3 py-1 bg-accent-50 text-accent-700 text-sm font-medium rounded-full">
          {duration}
        </span>
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-800 transition-colors duration-300">
        {title}
      </h3>

      <p className="text-gray-600 mb-6 leading-relaxed">
        {description}
      </p>

      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start space-x-3">
            <div className="flex-shrink-0 mt-1">
              <div className="w-5 h-5 rounded-full bg-accent-100 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-accent-500" />
              </div>
            </div>
            <span className="text-gray-700">{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        to="/courses"
        className="inline-flex items-center text-primary-700 font-semibold hover:text-primary-800 group-hover:translate-x-2 transition-all duration-300"
      >
        了解更多
        <svg
          className="w-5 h-5 ml-2 group-hover:ml-3 transition-all duration-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </Link>
    </div>
  );
}

export const courseData = [
  {
    icon: FileSpreadsheet,
    title: "项目1：数据清洗与基础统计",
    description: "学习使用pandas进行数据清洗、去重、异常值处理，以及基础统计分析。",
    features: ["数据去重", "缺失值处理", "异常值剔除", "基础统计分析", "数据导出"],
    duration: "1周",
  },
  {
    icon: LineChart,
    title: "项目2：时间序列分析",
    description: "掌握pandas时间格式转换、重采样，以及按周、按月聚合分析。",
    features: ["时间格式转换", "数据重采样", "周度分析", "月度分析", "时序可视化"],
    duration: "1周",
  },
  {
    icon: Database,
    title: "项目3：多表关联与宽表构建",
    description: "学习pandas多表merge关联，以及通过groupby构建宽表。",
    features: ["多表关联", "数据清洗", "分组聚合", "宽表构建", "业务指标计算"],
    duration: "1周",
  },
  {
    icon: BarChart3,
    title: "项目4：购物车分析",
    description: "分析购物车加购、转化、品类分布等核心指标。",
    features: ["加购行为分析", "转化率计算", "品类分布", "可视化分析", "业务洞察"],
    duration: "1周",
  },
  {
    icon: BrainCircuit,
    title: "项目5：特征工程与相关性分析",
    description: "学习特征构造、数据标准化，以及特征相关性分析。",
    features: ["特征构造", "数据标准化", "相关性分析", "热力图可视化", "特征选择"],
    duration: "1周",
  },
  {
    icon: TrendingUp,
    title: "项目6：RFM用户价值分群",
    description: "使用RFM模型和K-Means聚类进行用户价值分群。",
    features: ["RFM模型构建", "数据标准化", "K-Means聚类", "手肘法确定K值", "用户分群分析"],
    duration: "1周",
  },
  {
    icon: Database,
    title: "项目7：购物车商品搭配聚类",
    description: "通过K-Means聚类分析购物车商品搭配规律。",
    features: ["透视矩阵构建", "数据标准化", "K-Means聚类", "偏好分析", "可视化展示"],
    duration: "1周",
  },
  {
    icon: BrainCircuit,
    title: "项目8：监督分类建模",
    description: "使用逻辑回归模型预测用户分群。",
    features: ["数据标准化", "逻辑回归", "模型训练", "特征重要性分析", "模型评估"],
    duration: "1周",
  },
  {
    icon: FileSpreadsheet,
    title: "项目9：全流程自动化分析",
    description: "封装函数实现一键运行整套分析流程。",
    features: ["函数封装", "自动化分析", "图表导出", "数据导出", "报告生成"],
    duration: "1周",
  },
  {
    icon: BarChart3,
    title: "项目10：全流程闭环分析",
    description: "整合所有项目，构建完整的电商数据分析闭环。",
    features: ["数据整合", "深度清洗", "多维度分析", "全景可视化", "业务结论输出"],
    duration: "1周",
  },
];
