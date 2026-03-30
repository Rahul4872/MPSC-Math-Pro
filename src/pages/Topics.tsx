import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { PlayCircle, CheckCircle2 } from "lucide-react";

const topics = [
  {
    id: 1,
    title: "1. Number System (संख्या पद्धती)",
    description: "Types of numbers (Natural, Whole, Integers, Rational, Irrational), LCM & HCF, Divisibility rules, Unit digit / Last digit, Remainder concept, Simplification (BODMAS)",
    progress: 100,
    totalLessons: 8,
    completedLessons: 8,
  },
  {
    id: 2,
    title: "2. Simplification & Approximation",
    description: "BODMAS, Square, Cube, Surds & Indices, Approximation tricks",
    progress: 80,
    totalLessons: 5,
    completedLessons: 4,
  },
  {
    id: 3,
    title: "3. Average (सरासरी)",
    description: "Simple average, Weighted average, Combined average",
    progress: 60,
    totalLessons: 5,
    completedLessons: 3,
  },
  {
    id: 4,
    title: "4. Ratio & Proportion (अनुपात व समानुपात)",
    description: "Basic ratio, Proportion, Direct & Inverse proportion, Partnership",
    progress: 20,
    totalLessons: 6,
    completedLessons: 1,
  },
  {
    id: 5,
    title: "5. Percentage (टक्केवारी)",
    description: "Basic percentage, Increase / Decrease, Successive percentage, Population based problems",
    progress: 0,
    totalLessons: 6,
    completedLessons: 0,
  },
  {
    id: 6,
    title: "6. Profit, Loss & Discount (नफा-तोटा)",
    description: "CP, SP, Profit & Loss %, Discount, Marked price, Successive discount",
    progress: 0,
    totalLessons: 8,
    completedLessons: 0,
  },
  {
    id: 7,
    title: "7. Simple Interest (SI)",
    description: "Basic formula, Time, Rate, Principal problems",
    progress: 0,
    totalLessons: 4,
    completedLessons: 0,
  },
  {
    id: 8,
    title: "8. Compound Interest (CI)",
    description: "Annual / Half yearly / Quarterly, Difference SI vs CI",
    progress: 0,
    totalLessons: 5,
    completedLessons: 0,
  },
  {
    id: 9,
    title: "9. Time, Speed & Distance",
    description: "Speed formula, Relative speed, Trains, Boats & Streams",
    progress: 0,
    totalLessons: 7,
    completedLessons: 0,
  },
  {
    id: 10,
    title: "10. Time & Work",
    description: "Work efficiency, Pipes & Cisterns, Work & wages",
    progress: 100,
    totalLessons: 1,
    completedLessons: 1,
  },
  {
    id: 11,
    title: "11. Algebra (बीजगणित)",
    description: "Linear equations, Quadratic equations, Identities, Simplification",
    progress: 0,
    totalLessons: 5,
    completedLessons: 0,
  },
  {
    id: 12,
    title: "12. Geometry (भूमिती)",
    description: "Lines & Angles, Triangles, Quadrilaterals, Circles",
    progress: 0,
    totalLessons: 6,
    completedLessons: 0,
  },
  {
    id: 13,
    title: "13. Mensuration (मापन)",
    description: "Area (2D shapes), Perimeter, Surface area, Volume (3D shapes)",
    progress: 0,
    totalLessons: 7,
    completedLessons: 0,
  },
  {
    id: 14,
    title: "14. Data Interpretation (DI)",
    description: "Table, Bar graph, Pie chart, Line graph, Caselet DI",
    progress: 0,
    totalLessons: 8,
    completedLessons: 0,
  },
  {
    id: 15,
    title: "15. Data Sufficiency",
    description: "Statement-based logical maths",
    progress: 0,
    totalLessons: 4,
    completedLessons: 0,
  },
  {
    id: 16,
    title: "16. Probability (संभाव्यता)",
    description: "Basic probability, Conditional probability",
    progress: 0,
    totalLessons: 4,
    completedLessons: 0,
  },
  {
    id: 17,
    title: "17. Permutation & Combination",
    description: "Arrangement, Selection, Factorial",
    progress: 0,
    totalLessons: 5,
    completedLessons: 0,
  },
  {
    id: 18,
    title: "18. Series (Number Series)",
    description: "Missing number, Pattern recognition",
    progress: 0,
    totalLessons: 4,
    completedLessons: 0,
  },
  {
    id: 19,
    title: "19. Quantitative Aptitude Misc",
    description: "Ages problems, Mixture & Alligation, Partnership advanced, Calendar & Clock",
    progress: 100,
    totalLessons: 5,
    completedLessons: 5,
  }
];

export default function Topics() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">अभ्यासक्रम (Syllabus)</h2>
        <p className="text-slate-500 mt-2">MPSC परीक्षेसाठी आवश्यक गणिताचे सर्व विषय.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {topics.map((topic) => (
          <Card key={topic.id} className="flex flex-col">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg leading-tight">{topic.title}</CardTitle>
                {topic.progress === 100 && (
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                )}
              </div>
              <CardDescription className="mt-2 line-clamp-2">{topic.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-end">
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>{topic.completedLessons} / {topic.totalLessons} धडे पूर्ण</span>
                  <span>{topic.progress}%</span>
                </div>
                <Progress value={topic.progress} className={topic.progress === 100 ? "[&>div]:bg-green-500" : ""} />
                <Button 
                  className="w-full mt-4" 
                  variant={topic.progress === 100 ? "outline" : "default"}
                  onClick={() => navigate(`/topics/${topic.id}`)}
                >
                  <PlayCircle className="w-4 h-4 mr-2" />
                  {topic.progress === 100 ? "उजळणी करा" : topic.progress > 0 ? "पुढे सुरू ठेवा" : "सुरू करा"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
