import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, BookOpen, Calculator, Hash, Divide, FunctionSquare, ChevronRight, Binary, Sigma, Zap, Layers, Cpu, Network, Lightbulb } from "lucide-react";
import { numberSystemLessons } from "@/data/numberSystemLessons";
import { quantMiscLessons } from "@/data/quantMiscLessons";
import { timeAndWorkLessons } from "@/data/timeAndWorkLessons";

export default function TopicDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeLesson, setActiveLesson] = useState(0);

  let lessons: any[] = [];
  let topicTitle = "";

  if (id === "1") {
    lessons = numberSystemLessons;
    topicTitle = "Number System";
  } else if (id === "10") {
    lessons = timeAndWorkLessons;
    topicTitle = "Time & Work";
  } else if (id === "19") {
    lessons = quantMiscLessons;
    topicTitle = "Quantitative Aptitude Misc";
  } else {
    return (
      <div className="max-w-4xl mx-auto space-y-6 text-center py-20">
        <h2 className="text-2xl font-bold">या विषयाचा अभ्यासक्रम लवकरच उपलब्ध होईल!</h2>
        <p className="text-slate-500 mt-2">सध्या फक्त "Number System", "Time & Work" आणि "Quantitative Aptitude Misc" चा प्रगत अभ्यासक्रम उपलब्ध आहे.</p>
        <Button onClick={() => navigate("/topics")} className="mt-4">मागे जा</Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto pb-10 flex flex-col md:flex-row gap-6">
      {/* Sidebar / Tabs */}
      <div className="w-full md:w-80 shrink-0 space-y-4">
        <div className="flex items-center gap-3 mb-6">
          <Button variant="outline" size="icon" onClick={() => navigate("/topics")}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2 className="text-xl font-bold tracking-tight">{topicTitle}</h2>
        </div>
        
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <div className="p-4 bg-slate-50 border-b border-slate-200">
            <h3 className="font-semibold text-slate-700">प्रगत अभ्यासक्रम (Lessons)</h3>
          </div>
          <div className="flex flex-col">
            {lessons.map((lesson, index) => {
              const Icon = lesson.icon;
              const isActive = activeLesson === index;
              return (
                <button
                  key={index}
                  onClick={() => setActiveLesson(index)}
                  className={`flex items-center justify-between p-4 text-left transition-colors border-b border-slate-100 last:border-0 ${
                    isActive 
                      ? "bg-blue-50 text-blue-700 border-l-4 border-l-blue-600" 
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${isActive ? "text-blue-600" : "text-slate-400"}`} />
                    <span className={`text-sm ${isActive ? "font-semibold" : "font-medium"}`}>
                      {lesson.title}
                    </span>
                  </div>
                  <ChevronRight className={`w-4 h-4 ${isActive ? "text-blue-600" : "text-slate-300"}`} />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1">
        <Card className="shadow-md border-slate-200 min-h-[600px]">
          <CardHeader className="bg-white border-b border-slate-100 pb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                {(() => {
                  const ActiveIcon = lessons[activeLesson].icon;
                  return <ActiveIcon className="w-6 h-6" />;
                })()}
              </div>
              <CardTitle className="text-2xl text-slate-800">
                {lessons[activeLesson].title}
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6 md:p-8 bg-white">
            {lessons[activeLesson].content}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
