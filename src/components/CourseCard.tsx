import { Link } from "react-router-dom";
import { BarChart3, Database, FileSpreadsheet, LineChart, BrainCircuit } from "lucide-react";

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
    title: "Excel数据分析",
    description: "掌握Excel高级函数、数据透视表、Power Query等核心技能，高效处理和分析数据。",
    features: ["高级函数与公式", "数据透视表", "Power Query数据清洗", "数据可视化", "商业案例实战"],
    duration: "4周",
  },
  {
    icon: Database,
    title: "SQL数据库",
    description: "从基础SQL到高级查询，掌握MySQL、PostgreSQL等主流数据库，轻松处理海量数据。",
    features: ["SQL基础语法", "复杂查询", "数据库设计", "性能优化", "实战项目"],
    duration: "4周",
  },
  {
    icon: BarChart3,
    title: "Python编程",
    description: "从零开始学习Python编程，掌握NumPy、Pandas等数据分析核心库。",
    features: ["Python基础", "NumPy数值计算", "Pandas数据处理", "数据清洗", "实战项目"],
    duration: "6周",
  },
  {
    icon: LineChart,
    title: "数据可视化",
    description: "学习Matplotlib、Seaborn、Tableau等工具，制作专业的数据报告和可视化图表。",
    features: ["Matplotlib绘图", "Seaborn统计可视化", "Tableau交互式图表", "数据讲故事", "作品集制作"],
    duration: "4周",
  },
  {
    icon: BrainCircuit,
    title: "机器学习入门",
    description: "了解机器学习基础概念，掌握Scikit-learn库，完成完整的机器学习项目。",
    features: ["机器学习基础", "Scikit-learn", "监督学习", "模型评估", "实战项目"],
    duration: "6周",
  },
];
