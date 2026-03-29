import { useState, useRef } from "react";
import { GoogleGenAI } from "@google/genai";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { BrainCircuit, Send, Image as ImageIcon, Loader2, X } from "lucide-react";
import ReactMarkdown from 'react-markdown';

export default function DoubtSolver() {
  const [prompt, setPrompt] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string | null>(null);
  const [response, setResponse] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMimeType(file.type);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        // Extract just the base64 data part
        const base64Data = base64String.split(',')[1];
        setImage(base64Data);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImage(null);
    setMimeType(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async () => {
    if (!prompt.trim() && !image) return;

    setIsLoading(true);
    setResponse("");

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const systemInstruction = "You are an expert MPSC (Maharashtra Public Service Commission) Mathematics tutor. A student has asked a doubt. Please provide a clear, step-by-step solution. Explain the concepts simply. Provide the explanation primarily in Marathi, with English terms where appropriate for math terminology. Format your response clearly using Markdown.";

      let result;

      if (image && mimeType) {
        // Use gemini-2.5-flash for multimodal
        result = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: {
            parts: [
              { text: prompt || "कृपया या गणिताचे उत्तर स्टेप-बाय-स्टेप स्पष्ट करा." },
              { inlineData: { data: image, mimeType: mimeType } }
            ]
          },
          config: { systemInstruction }
        });
      } else {
        // Use gemini-3-flash-preview for text only
        result = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: prompt,
          config: { systemInstruction }
        });
      }

      setResponse(result.text || "क्षमस्व, उत्तर मिळवण्यात अडचण आली.");
    } catch (error) {
      console.error("Error calling Gemini:", error);
      setResponse("क्षमस्व, काही तांत्रिक अडचण आली आहे. कृपया API Key तपासा आणि पुन्हा प्रयत्न करा.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
          <BrainCircuit className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-3xl font-bold tracking-tight">AI मार्गदर्शक (Doubt Solver)</h2>
          <p className="text-slate-500 mt-1">गणिताचा कोणताही प्रश्न विचारा किंवा फोटो अपलोड करा, आणि मिळवा स्टेप-बाय-स्टेप उत्तर.</p>
        </div>
      </div>

      <Card className="shadow-md border-slate-200">
        <CardContent className="p-6 space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">तुमचा प्रश्न येथे टाईप करा:</label>
            <Textarea 
              placeholder="उदा. एका माणसाने 1200 रुपयांना एक सायकल खरेदी केली आणि 1500 रुपयांना विकली, तर त्याचा शेकडा नफा किती?"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="min-h-[120px] text-base resize-y"
            />
          </div>

          {image && (
            <div className="relative inline-block mt-4">
              <img 
                src={`data:${mimeType};base64,${image}`} 
                alt="Uploaded doubt" 
                className="max-h-48 rounded-lg border border-slate-200 shadow-sm"
              />
              <button 
                onClick={removeImage}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-md hover:bg-red-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                ref={fileInputRef}
                onChange={handleImageUpload}
              />
              <Button 
                variant="outline" 
                onClick={() => fileInputRef.current?.click()}
                className="w-full sm:w-auto"
              >
                <ImageIcon className="w-4 h-4 mr-2" />
                फोटो अपलोड करा
              </Button>
            </div>
            
            <Button 
              onClick={handleSubmit} 
              disabled={isLoading || (!prompt.trim() && !image)}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  उत्तर शोधत आहे...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  प्रश्न विचारा
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {response && (
        <Card className="shadow-md border-blue-100 bg-slate-50 overflow-hidden">
          <CardHeader className="bg-blue-50 border-b border-blue-100 pb-4">
            <CardTitle className="text-blue-800 flex items-center gap-2">
              <BrainCircuit className="w-5 h-5" />
              AI चे उत्तर (Solution)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="prose prose-slate max-w-none prose-p:leading-relaxed prose-pre:bg-slate-800 prose-pre:text-slate-50">
              <ReactMarkdown>{response}</ReactMarkdown>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
