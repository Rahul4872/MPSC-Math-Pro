import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, BookOpen, Calculator, Hash, Divide, FunctionSquare, ChevronRight, Binary, Sigma, Zap, Layers, Cpu, Network, Lightbulb } from "lucide-react";
import { practiceQuestions } from "@/data/numberSystemPractice";

export default function TopicDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeLesson, setActiveLesson] = useState(0);

  if (id !== "1") {
    return (
      <div className="max-w-4xl mx-auto space-y-6 text-center py-20">
        <h2 className="text-2xl font-bold">या विषयाचा अभ्यासक्रम लवकरच उपलब्ध होईल!</h2>
        <p className="text-slate-500 mt-2">सध्या फक्त "Number System" चा प्रगत अभ्यासक्रम उपलब्ध आहे.</p>
        <Button onClick={() => navigate("/topics")} className="mt-4">मागे जा</Button>
      </div>
    );
  }

  const lessons = [
    {
      title: "1. प्रगत संख्या वर्गीकरण (Advanced Classification)",
      icon: Hash,
      content: (
        <div className="space-y-6 text-slate-700 leading-relaxed">
          <p className="text-lg font-medium text-slate-900">संख्यांचे अत्यंत प्रगत वर्गीकरण आणि त्यांचे गुणधर्म (Properties of Numbers)</p>
          
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">1. Perfect Numbers (परिपूर्ण संख्या) & Mersenne Primes</h4>
              <p className="mt-2">ज्या संख्येच्या सर्व विभाजकांची बेरीज (ती संख्या वगळून) त्या संख्येइतकीच असते. (उदा. 6, 28, 496, 8128).</p>
              <p className="mt-2 font-semibold text-slate-900">Mersenne Prime Formula (यूलरचा सिद्धांत):</p>
              <p className="bg-white p-2 border rounded mt-1 font-mono text-blue-700">Perfect Number = 2<sup>(p−1)</sup> × (2<sup>p</sup> − 1)</p>
              <p className="text-sm mt-1">येथे <code className="bg-slate-200 px-1 rounded">2<sup>p</sup> − 1</code> ही मूळ संख्या (Mersenne Prime) असली पाहिजे. (उदा. p=2 ठेवल्यास, 2<sup>1</sup> × (4-1) = 2 × 3 = 6).</p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">2. Euler's Totient Function − φ(n)</h4>
              <p className="mt-2">φ(n) म्हणजे 'n' पेक्षा लहान आणि 'n' शी सह-मूळ (Co-prime) असलेल्या संख्यांची एकूण संख्या.</p>
              <p className="mt-2 font-semibold text-slate-900">सूत्र (Formula):</p>
              <p className="bg-white p-2 border rounded mt-1 font-mono text-blue-700">φ(n) = n × (1 − 1/p₁) × (1 − 1/p₂) × ...</p>
              <p className="text-sm mt-1">येथे p₁, p₂ हे 'n' चे मूळ अवयव (Prime Factors) आहेत.</p>
              <div className="mt-2 text-sm bg-blue-100 p-2 rounded">
                <strong>उदा. φ(12) काढा:</strong> 12 = 2<sup>2</sup> × 3. मूळ अवयव 2 आणि 3.<br/>
                φ(12) = 12 × (1 − 1 ÷ 2) × (1 − 1 ÷ 3) = 12 × (1 ÷ 2) × (2 ÷ 3) = 4.<br/>
                (12 पेक्षा लहान सह-मूळ संख्या: 1, 5, 7, 11 ➔ एकूण 4).
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">3. Triangular Numbers (त्रिकोणी संख्या)</h4>
              <p className="mt-2">ज्या संख्या ठिपक्यांच्या साहाय्याने समभुज त्रिकोणात मांडता येतात. (उदा. 1, 3, 6, 10, 15...)</p>
              <p className="bg-white p-2 border rounded mt-1 font-mono text-blue-700">n वी त्रिकोणी संख्या = n(n + 1) ÷ 2</p>
              <p className="text-sm mt-1">कोणत्याही दोन सलग त्रिकोणी संख्यांची बेरीज ही नेहमी 'पूर्ण वर्ग संख्या' (Perfect Square) असते. (उदा. 3 + 6 = 9, 6 + 10 = 16).</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "2. प्रगत विभाज्यता (Advanced Divisibility & Osculators)",
      icon: Divide,
      content: (
        <div className="space-y-6 text-slate-700 leading-relaxed">
          <p className="text-lg font-medium text-slate-900">Osculator Method (बीजांक पद्धत) आणि 7, 11, 13 चा एकत्रित नियम</p>
          
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">1. The Triplet Rule (7, 11, 13 ची एकत्रित कसोटी)</h4>
              <p className="mt-2">कोणत्याही मोठ्या संख्येला 7, 11 किंवा 13 ने भाग जातो की नाही हे तपासण्यासाठी:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                <li>उजवीकडून 3-3 अंकांच्या जोड्या (Triplets) बनवा.</li>
                <li>सम स्थानावरील जोड्यांची बेरीज आणि विषम स्थानावरील जोड्यांची बेरीज करा.</li>
                <li>त्यांच्यातील फरक (Difference) काढा.</li>
                <li>जर फरकाला 7, 11 किंवा 13 ने भाग जात असेल, तर मूळ संख्येलाही भाग जातो.</li>
              </ul>
              <div className="mt-2 text-sm bg-blue-100 p-2 rounded">
                <strong>उदा. 5922:</strong> जोड्या 005 आणि 922. फरक = 922 − 5 = 917.<br/>
                917 ला 7 ने भाग जातो (131), म्हणून 5922 ला 7 ने भाग जातो.
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">2. Osculators (प्रगत मूळ संख्यांच्या कसोट्या)</h4>
              <p className="mt-2 text-sm">मोठ्या मूळ संख्यांसाठी (Prime Numbers) Osculator (गुणक) वापरतात. शेवटच्या अंकाला Osculator ने गुणून उरलेल्या संख्येत मिळवतात (Positive) किंवा वजा करतात (Negative).</p>
              
              <div className="overflow-x-auto mt-3">
                <table className="w-full text-sm text-left border-collapse">
                  <thead className="bg-blue-100 text-blue-900">
                    <tr>
                      <th className="p-2 border">Divisor (भाजक)</th>
                      <th className="p-2 border">Osculator Type</th>
                      <th className="p-2 border">Multiplier (गुणक)</th>
                      <th className="p-2 border">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td className="p-2 border font-bold">7</td><td className="p-2 border">Negative</td><td className="p-2 border">2</td><td className="p-2 border">वजा करा (Subtract)</td></tr>
                    <tr><td className="p-2 border font-bold">13</td><td className="p-2 border">Positive</td><td className="p-2 border">4</td><td className="p-2 border">मिळवा (Add)</td></tr>
                    <tr><td className="p-2 border font-bold">17</td><td className="p-2 border">Negative</td><td className="p-2 border">5</td><td className="p-2 border">वजा करा (Subtract)</td></tr>
                    <tr><td className="p-2 border font-bold">19</td><td className="p-2 border">Positive</td><td className="p-2 border">2</td><td className="p-2 border">मिळवा (Add)</td></tr>
                    <tr><td className="p-2 border font-bold">23</td><td className="p-2 border">Positive</td><td className="p-2 border">7</td><td className="p-2 border">मिळवा (Add)</td></tr>
                    <tr><td className="p-2 border font-bold">29</td><td className="p-2 border">Positive</td><td className="p-2 border">3</td><td className="p-2 border">मिळवा (Add)</td></tr>
                    <tr><td className="p-2 border font-bold">31</td><td className="p-2 border">Negative</td><td className="p-2 border">3</td><td className="p-2 border">वजा करा (Subtract)</td></tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-3 text-sm bg-blue-100 p-2 rounded">
                <strong>उदा. 29 ची कसोटी (Positive Osculator 3):</strong> 348 ➔ 34 + (8 × 3) = 34 + 24 = 58. (58 ला 29 ने भाग जातो).
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "3. शेवटचे दोन अंक (Last Two Digits Extreme)",
      icon: Calculator,
      content: (
        <div className="space-y-6 text-slate-700 leading-relaxed">
          <p className="text-lg font-medium text-slate-900">फक्त एकक अंक नाही, तर शेवटचे दोन अंक (Tens & Unit Digit) काढण्याच्या प्रगत ट्रिक्स (CAT/CSAT Level).</p>
          
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">1. संख्या ज्यांच्या शेवटी 1 आहे (Numbers ending in 1)</h4>
              <p className="mt-2 font-mono text-blue-700 bg-white p-2 border rounded">(...a1)<sup>(...b)</sup> ➔ शेवटचे दोन अंक = (a × b चा एकक अंक) आणि 1</p>
              <div className="mt-2 text-sm bg-blue-100 p-2 rounded">
                <strong>उदा. (31)<sup>47</sup>:</strong><br/>
                एकक अंक = 1<br/>
                दशक अंक = 3 × 7 = 21 चा एकक अंक = 1<br/>
                <strong>उत्तर: शेवटचे दोन अंक = 11</strong>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">2. संख्या ज्यांच्या शेवटी 3, 7, 9 आहे</h4>
              <p className="mt-2 text-sm">यांना अशा घातांकात रूपांतरित करा ज्याच्या शेवटी 1 येईल. (उदा. 3<sup>4</sup> = 81, 7<sup>4</sup> = 2401, 9<sup>2</sup> = 81).</p>
              <div className="mt-2 text-sm bg-blue-100 p-2 rounded">
                <strong>उदा. (17)<sup>288</sup>:</strong><br/>
                = (17<sup>4</sup>)<sup>72</sup> = (83521)<sup>72</sup><br/>
                आता शेवटी 1 आहे. (21)<sup>72</sup> ➔ दशक अंक = 2 × 2 = 4, एकक = 1.<br/>
                <strong>उत्तर: 41</strong>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">3. सम संख्या (Numbers ending in 2, 4, 6, 8)</h4>
              <p className="mt-2 text-sm">येथे 2<sup>10</sup> = 1024 चा नियम वापरतात. 24 च्या घातांकाचे एक विशेष वैशिष्ट्य आहे:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-sm font-mono text-blue-800">
                <li>24<sup>(Odd Number)</sup> = शेवटचे दोन अंक 24</li>
                <li>24<sup>(Even Number)</sup> = शेवटचे दोन अंक 76</li>
                <li>76<sup>(Any Number)</sup> = शेवटचे दोन अंक 76</li>
              </ul>
              <div className="mt-2 text-sm bg-blue-100 p-2 rounded">
                <strong>उदा. 2<sup>543</sup>:</strong><br/>
                = 2<sup>540</sup> × 2<sup>3</sup> = (2<sup>10</sup>)<sup>54</sup> × 8<br/>
                = (1024)<sup>54</sup> × 8 ➔ (24)<sup>54</sup> × 8<br/>
                24 चा सम घात = 76. ➔ 76 × 8 = 608.<br/>
                <strong>उत्तर: 08</strong>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "4. प्रगत बाकी सिद्धांत (Extreme Remainder Theorems)",
      icon: FunctionSquare,
      content: (
        <div className="space-y-6 text-slate-700 leading-relaxed">
          <p className="text-lg font-medium text-slate-900">राज्यसेवा CSAT मधील सर्वात कठीण प्रश्नांसाठी (Chinese Remainder & Successive Division).</p>
          
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">1. Chinese Remainder Theorem (CRT)</h4>
              <p className="mt-2 text-sm">जेव्हा भाजक (Divisor) मोठा असतो, तेव्हा त्याचे सह-मूळ (Co-prime) अवयव पाडून बाकी काढली जाते.</p>
              <div className="mt-2 text-sm bg-blue-100 p-3 rounded">
                <strong>प्रश्न:</strong> एका संख्येला 5 ने भागल्यास 3 बाकी उरते आणि 7 ने भागल्यास 2 बाकी उरते. तर त्या संख्येला 35 ने भागल्यास बाकी काय उरेल?<br/>
                <strong>स्पष्टीकरण:</strong><br/>
                N = 5k + 3 ➔ 3, 8, 13, 18, 23, 28...<br/>
                N = 7m + 2 ➔ 2, 9, 16, 23, 30...<br/>
                दोन्ही मालिकांमधील सामायिक संख्या = 23.<br/>
                <strong>उत्तर: 23</strong>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">2. Successive Division (क्रमवार भागाकार)</h4>
              <p className="mt-2 text-sm">जेव्हा एखाद्या संख्येला 'd₁' ने भागले जाते, आणि आलेल्या भागाकाराला (Quotient) पुन्हा 'd₂' ने भागले जाते.</p>
              <div className="mt-2 text-sm bg-blue-100 p-3 rounded">
                <strong>प्रश्न:</strong> एका संख्येला क्रमवार 4 आणि 5 ने भागल्यास बाकी अनुक्रमे 1 आणि 4 उरते. जर त्याच संख्येला 5 आणि 4 ने क्रमवार भागले तर बाकी काय उरेल?<br/>
                <strong>स्पष्टीकरण:</strong><br/>
                सर्वात लहान संख्या शोधण्याची पद्धत: (शेवटचा भागाकार 0 मानून)<br/>
                Number = d₁ × (d₂ × 0 + r₂) + r₁<br/>
                Number = 4 × (5 × 0 + 4) + 1 = 4 × 4 + 1 = 17.<br/>
                आता 17 ला 5 ने भागल्यास: बाकी 2, भागाकार 3.<br/>
                भागाकार 3 ला 4 ने भागल्यास: बाकी 3.<br/>
                <strong>उत्तर: अनुक्रमे 2 आणि 3.</strong>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">3. Wilson's Theorem (विल्सनचा सिद्धांत)</h4>
              <p className="mt-2 font-mono text-blue-700 bg-white p-2 border rounded">((P − 1)! + 1) नेहमी P ने पूर्ण भाग जातो. (P = Prime Number)</p>
              <p className="text-sm mt-2">याचाच अर्थ: <strong>(P − 1)! ला P ने भागल्यास बाकी नेहमी (P − 1) उरते.</strong></p>
              <p className="text-sm mt-1">तसेच: <strong>(P − 2)! ला P ने भागल्यास बाकी नेहमी 1 उरते.</strong></p>
              <div className="mt-2 text-sm bg-blue-100 p-2 rounded">
                <strong>उदा. 29! ÷ 31 ची बाकी किती?</strong><br/>
                येथे P = 31. (P − 2)! = 29!<br/>
                नियमानुसार (P − 2)! ÷ P ची बाकी 1 असते.<br/>
                <strong>उत्तर: 1</strong>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "5. अवयव, शून्यांची संख्या आणि Base System",
      icon: Binary,
      content: (
        <div className="space-y-6 text-slate-700 leading-relaxed">
          <p className="text-lg font-medium text-slate-900">Legendre's Formula आणि Base System (Radix) चे प्रगत नियम.</p>
          
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">1. Legendre's Formula (n! मधील मूळ संख्येचा सर्वात मोठा घात)</h4>
              <p className="mt-2 text-sm">n! (n factorial) मध्ये एखाद्या मूळ संख्येचा (p) जास्तीत जास्त किती घात (Highest Power) सामावलेला आहे हे काढण्यासाठी:</p>
              <p className="bg-white p-2 border rounded mt-1 font-mono text-blue-700">Highest Power = [n/p] + [n/p<sup>2</sup>] + [n/p<sup>3</sup>] + ...</p>
              <div className="mt-2 text-sm bg-blue-100 p-3 rounded">
                <strong>प्रश्न:</strong> 100! मध्ये 3 चा सर्वात मोठा घात (Highest power of 3) किती?<br/>
                = [100 ÷ 3] + [100 ÷ 9] + [100 ÷ 27] + [100 ÷ 81]<br/>
                = 33 + 11 + 3 + 1 = 48.<br/>
                <strong>उत्तर: 3<sup>48</sup></strong>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">2. प्रगत अवयव विश्लेषण (Advanced Factors Analysis)</h4>
              <p className="mt-2 text-sm">N = p<sup>a</sup> × q<sup>b</sup> × r<sup>c</sup> (p, q, r मूळ संख्या)</p>
              <ul className="list-disc pl-5 mt-2 space-y-2 text-sm">
                <li><strong>सम अवयव (Even Factors):</strong> 2 च्या घातांकात 1 मिळवू नका. (a) × (b+1) × (c+1)</li>
                <li><strong>विषम अवयव (Odd Factors):</strong> 2 चा घात पूर्णपणे वगळा. (b+1) × (c+1)</li>
                <li><strong>पूर्ण वर्ग अवयव (Perfect Square Factors):</strong> घातांकाला 2 ने भागून 1 मिळवा. ([a/2]+1) × ([b/2]+1)...</li>
                <li><strong>अवयवांचा गुणाकार (Product of Factors):</strong> N<sup>(Total Factors ÷ 2)</sup></li>
              </ul>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">3. Base System (संख्या प्रणाली − Radix)</h4>
              <p className="mt-2 text-sm">दशमान (Base 10) व्यतिरिक्त इतर बेस मधील गणिते (उदा. Binary, Octal, Hexadecimal किंवा कोणताही Base 'x').</p>
              <div className="mt-2 text-sm bg-blue-100 p-3 rounded">
                <strong>प्रश्न:</strong> एका अज्ञात Base 'x' मध्ये, 32 + 45 = 100 आहे. तर Base 'x' काय असेल?<br/>
                <strong>स्पष्टीकरण:</strong><br/>
                (3x + 2) + (4x + 5) = (1 × x<sup>2</sup> + 0 × x + 0)<br/>
                7x + 7 = x<sup>2</sup><br/>
                x<sup>2</sup> − 7x − 7 = 0 (हे समीकरण सोडवून Base काढता येतो. CAT/CSAT मध्ये असे प्रश्न पर्यायांवरून सोडवणे सोपे जाते).
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "6. डिजिटल सम (Digital Sum / Navansh)",
      icon: Sigma,
      content: (
        <div className="space-y-6 text-slate-700 leading-relaxed">
          <p className="text-lg font-medium text-slate-900">डिजिटल सम (Casting out 9s) आणि त्याचे अत्यंत प्रगत उपयोग.</p>
          
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">1. डिजिटल सम म्हणजे काय?</h4>
              <p className="mt-2 text-sm">एखाद्या संख्येतील सर्व अंकांची बेरीज करत राहणे जोपर्यंत एकच अंक मिळत नाही. या प्रक्रियेत 9 किंवा ज्या अंकांची बेरीज 9 होते त्यांना वगळले जाते (Casting out 9s).</p>
              <div className="mt-2 text-sm bg-blue-100 p-2 rounded">
                <strong>उदा. 54872:</strong> 5+4=9 (वगळा), 7+2=9 (वगळा). उरला फक्त 8.<br/>
                म्हणून 54872 चा डिजिटल सम = 8.
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">2. पूर्ण वर्ग संख्या ओळखणे (Perfect Squares)</h4>
              <p className="mt-2 text-sm">कोणत्याही पूर्ण वर्ग संख्येचा डिजिटल सम नेहमी <strong>1, 4, 7 किंवा 9</strong> हाच असतो. जर डिजिटल सम 2, 3, 5, 6, 8 असेल, तर ती संख्या कधीही पूर्ण वर्ग असू शकत नाही.</p>
              <div className="mt-2 text-sm bg-blue-100 p-3 rounded">
                <strong>प्रश्न:</strong> खालीलपैकी कोणती संख्या पूर्ण वर्ग असू शकते? (A) 12345 (B) 54321 (C) 104976<br/>
                <strong>स्पष्टीकरण:</strong><br/>
                (A) 1+2+3+4+5 = 15 ➔ 1+5 = 6 (पूर्ण वर्ग नाही)<br/>
                (B) 5+4+3+2+1 = 15 ➔ 6 (पूर्ण वर्ग नाही)<br/>
                (C) 1+0+4+9+7+6 ➔ 9 वगळा, 4+6+7+1 = 18 ➔ 9. (ही पूर्ण वर्ग असू शकते. प्रत्यक्षात हा 324 चा वर्ग आहे).
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">3. प्रगत गणितांमध्ये पर्यायांवरून उत्तर काढणे</h4>
              <p className="mt-2 text-sm">गुणाकार, बेरीज, वजाबाकी मध्ये (LHS चा डिजिटल सम = RHS चा डिजिटल सम) असतो.</p>
              <div className="mt-2 text-sm bg-blue-100 p-3 rounded">
                <strong>प्रश्न:</strong> 435 × 789 = ?<br/>
                (A) 343215 (B) 343225 (C) 343235<br/>
                <strong>स्पष्टीकरण:</strong><br/>
                435 चा DS = 4+3+5 = 12 ➔ 3<br/>
                789 चा DS = 7+8+9 ➔ 9 वगळा ➔ 15 ➔ 6<br/>
                LHS DS = 3 × 6 = 18 ➔ 9.<br/>
                आता पर्यायांचा DS तपासा: (A) 3+4+3+2+1+5 = 18 ➔ 9. (B) DS=1, (C) DS=2.<br/>
                <strong>उत्तर: (A) 343215</strong>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "7. फर्मा आणि यूलरचे प्रगत सिद्धांत",
      icon: Zap,
      content: (
        <div className="space-y-6 text-slate-700 leading-relaxed">
          <p className="text-lg font-medium text-slate-900">Fermat's Little Theorem आणि Euler's Theorem (प्रचंड मोठ्या घातांकांची बाकी काढण्यासाठी).</p>
          
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">1. Fermat's Little Theorem</h4>
              <p className="mt-2 font-mono text-blue-700 bg-white p-2 border rounded">a<sup>(p−1)</sup> ≡ 1 (mod p)</p>
              <p className="text-sm mt-2">जर 'p' ही मूळ संख्या (Prime) असेल आणि 'a' व 'p' सह-मूळ (Co-prime) असतील, तर a<sup>(p−1)</sup> ला p ने भागल्यास बाकी नेहमी 1 उरते.</p>
              <div className="mt-2 text-sm bg-blue-100 p-3 rounded">
                <strong>प्रश्न:</strong> 2<sup>100</sup> ला 101 ने भागल्यास बाकी किती?<br/>
                <strong>स्पष्टीकरण:</strong> 101 ही मूळ संख्या आहे. येथे a = 2, p = 101.<br/>
                फर्माच्या सिद्धांतानुसार: 2<sup>(101-1)</sup> ≡ 1 (mod 101)<br/>
                म्हणजेच 2<sup>100</sup> ला 101 ने भागल्यास बाकी 1 उरेल.<br/>
                <strong>उत्तर: 1</strong>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">2. Euler's Theorem (यूलरचा सिद्धांत)</h4>
              <p className="mt-2 text-sm">जेव्हा भाजक मूळ संख्या नसतो (Composite Number), तेव्हा यूलरचा सिद्धांत वापरतात.</p>
              <p className="bg-white p-2 border rounded mt-1 font-mono text-blue-700">a<sup>φ(n)</sup> ≡ 1 (mod n)</p>
              <p className="text-sm mt-2">येथे φ(n) हे यूलरचे Totient Function आहे. 'a' आणि 'n' सह-मूळ असले पाहिजेत.</p>
              <div className="mt-2 text-sm bg-blue-100 p-3 rounded">
                <strong>प्रश्न:</strong> 7<sup>50</sup> ला 90 ने भागल्यास बाकी किती?<br/>
                <strong>स्पष्टीकरण:</strong><br/>
                प्रथम φ(90) काढा: 90 = 2 × 3<sup>2</sup> × 5<br/>
                φ(90) = 90 × (1 − 1 ÷ 2) × (1 − 1 ÷ 3) × (1 − 1 ÷ 5) = 90 × 1 ÷ 2 × 2 ÷ 3 × 4 ÷ 5 = 24.<br/>
                यूलरच्या सिद्धांतानुसार: 7<sup>24</sup> ≡ 1 (mod 90).<br/>
                आपल्याला 7<sup>50</sup> हवे आहे. 7<sup>50</sup> = (7<sup>24</sup>)<sup>2</sup> × 7<sup>2</sup><br/>
                बाकी = (1)<sup>2</sup> × 49 = 49.<br/>
                <strong>उत्तर: 49</strong>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "8. गुंतागुंतीच्या श्रेणीतील शून्यांची संख्या",
      icon: Layers,
      content: (
        <div className="space-y-6 text-slate-700 leading-relaxed">
          <p className="text-lg font-medium text-slate-900">Trailing Zeros in Complex Series (फॅक्टोरियलच्या बेरजा आणि गुणाकार).</p>
          
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">1. फॅक्टोरियलची बेरीज (Addition of Factorials)</h4>
              <p className="mt-2 text-sm">जेव्हा दोन फॅक्टोरियलची बेरीज केली जाते (उदा. A! + B!, जेथे A &lt; B), तेव्हा एकूण शून्यांची संख्या ही <strong>लहान फॅक्टोरियलमधील (A!) शून्यांच्या संख्येइतकीच</strong> असते.</p>
              <div className="mt-2 text-sm bg-blue-100 p-3 rounded">
                <strong>प्रश्न:</strong> 100! + 200! च्या शेवटी किती शून्य असतील?<br/>
                <strong>स्पष्टीकरण:</strong><br/>
                100! मधील शून्य = [100 ÷ 5] + [100 ÷ 25] = 20 + 4 = 24.<br/>
                200! मधील शून्य = [200 ÷ 5] + [200 ÷ 25] + [200 ÷ 125] = 40 + 8 + 1 = 49.<br/>
                जेव्हा आपण या दोन संख्यांची बेरीज करू, तेव्हा लहान संख्येचे 24 शून्यच शेवटी राहतील (कारण 25 व्या स्थानी 100! मध्ये एखादा अंक असेल जो 0 नसेल).<br/>
                <strong>उत्तर: 24 शून्य</strong>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">2. फॅक्टोरियलचा गुणाकार (Multiplication of Factorials)</h4>
              <p className="mt-2 text-sm">जेव्हा दोन फॅक्टोरियलचा गुणाकार केला जातो (A! × B!), तेव्हा एकूण शून्यांची संख्या ही <strong>दोन्ही फॅक्टोरियलमधील शून्यांच्या बेरजेइतकी</strong> असते.</p>
              <div className="mt-2 text-sm bg-blue-100 p-3 rounded">
                <strong>प्रश्न:</strong> 100! × 200! च्या शेवटी किती शून्य असतील?<br/>
                <strong>स्पष्टीकरण:</strong><br/>
                100! मधील शून्य = 24.<br/>
                200! मधील शून्य = 49.<br/>
                गुणाकारात शून्य जोडले जातात (उदा. 100 × 1000 = 100000, 2+3=5 शून्य).<br/>
                एकूण शून्य = 24 + 49 = 73.<br/>
                <strong>उत्तर: 73 शून्य</strong>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">3. प्रगत घातांक श्रेणी (Advanced Power Series)</h4>
              <p className="mt-2 text-sm">1<sup>1</sup> × 2<sup>2</sup> × 3<sup>3</sup> × ... × 100<sup>100</sup> या श्रेणीत किती शून्य असतील?</p>
              <div className="mt-2 text-sm bg-blue-100 p-3 rounded">
                <strong>स्पष्टीकरण:</strong><br/>
                येथे 5 च्या पटीतील संख्यांवर लक्ष केंद्रित करा: 5<sup>5</sup>, 10<sup>10</sup>, 15<sup>15</sup>... 100<sup>100</sup>.<br/>
                शून्यांची संख्या = 5 + 10 + 15 + ... + 100<br/>
                पण 25, 50, 75, 100 मध्ये 5 चा वर्ग आहे, त्यामुळे त्यांचे घात पुन्हा मोजावे लागतील (+ 25 + 50 + 75 + 100).<br/>
                पहिली बेरीज (AP): 5 × (1+2+...+20) = 5 × 210 = 1050.<br/>
                दुसरी बेरीज: 25 + 50 + 75 + 100 = 250.<br/>
                एकूण शून्य = 1050 + 250 = 1300.<br/>
                <strong>उत्तर: 1300 शून्य</strong>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "9. प्रगत संख्या प्रणाली (Advanced Base System)",
      icon: Cpu,
      content: (
        <div className="space-y-6 text-slate-700 leading-relaxed">
          <p className="text-lg font-medium text-slate-900">इतर Base मधील बेरीज, वजाबाकी आणि अपूर्णांकांचे रूपांतरण.</p>
          
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">1. Base N मधील बेरीज (Addition in Base N)</h4>
              <p className="mt-2 text-sm">दशमान (Base 10) मध्ये बेरीज 10 च्या पुढे गेल्यावर आपण हातचा (Carry) घेतो. Base N मध्ये बेरीज N च्या पुढे गेल्यावर हातचा घ्यावा लागतो.</p>
              <div className="mt-2 text-sm bg-blue-100 p-3 rounded">
                <strong>प्रश्न:</strong> (456)₈ + (237)₈ = (?)₈<br/>
                <strong>स्पष्टीकरण:</strong><br/>
                एकक: 6 + 7 = 13. (Base 8 मध्ये 13 म्हणजे 8 + 5). खाली 5 लिहा, हातचा 1.<br/>
                दशक: 5 + 3 + 1 (हातचा) = 9. (Base 8 मध्ये 9 म्हणजे 8 + 1). खाली 1 लिहा, हातचा 1.<br/>
                शतक: 4 + 2 + 1 (हातचा) = 7. (7 हा 8 पेक्षा लहान आहे, तसाच लिहा).<br/>
                <strong>उत्तर: (715)₈</strong>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">2. अपूर्णांकांचे रूपांतरण (Fractional Conversion)</h4>
              <p className="mt-2 text-sm">दशमान अपूर्णांकाला (Decimal Fraction) इतर Base मध्ये रूपांतरित करण्यासाठी, अपूर्णांकाला त्या Base ने गुणाकार करत राहा.</p>
              <div className="mt-2 text-sm bg-blue-100 p-3 rounded">
                <strong>प्रश्न:</strong> (0.625)₁₀ ला Binary (Base 2) मध्ये रूपांतरित करा.<br/>
                <strong>स्पष्टीकरण:</strong><br/>
                0.625 × 2 = <strong>1</strong>.250 (पूर्णांक 1 वेगळा काढा)<br/>
                0.250 × 2 = <strong>0</strong>.500 (पूर्णांक 0 वेगळा काढा)<br/>
                0.500 × 2 = <strong>1</strong>.000 (पूर्णांक 1 वेगळा काढा. अपूर्णांक 0 झाला, थांबा).<br/>
                वरपासून खालपर्यंत पूर्णांक लिहा: 101.<br/>
                <strong>उत्तर: (0.101)₂</strong>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "10. पॉवर टॉवर आणि टेट्रेशन (Power Towers & Tetration)",
      icon: Network,
      content: (
        <div className="space-y-6 text-slate-700 leading-relaxed">
          <p className="text-lg font-medium text-slate-900">a<sup>(b<sup>(c<sup>d</sup>)</sup>)</sup> अशा स्वरूपातील प्रश्नांचा एकक अंक काढणे.</p>
          
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">1. Top-Down vs Bottom-Up</h4>
              <p className="mt-2 text-sm">पॉवर टॉवर नेहमी <strong>वरपासून खाली (Top-Down)</strong> सोडवला जातो. a<sup>(b<sup>c</sup>)</sup> याचा अर्थ a<sup>( (b<sup>c</sup>) )</sup> असा होतो, (a<sup>b</sup>)<sup>c</sup> असा नाही.</p>
              <div className="mt-2 text-sm bg-blue-100 p-2 rounded">
                उदा. 2<sup>(3<sup>2</sup>)</sup> = 2<sup>9</sup> = 512.<br/>
                (2<sup>3</sup>)<sup>2</sup> = 8<sup>2</sup> = 64. (हे दोन्ही वेगळे आहेत).
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">2. पॉवर टॉवरचा एकक अंक (Unit Digit of Power Tower)</h4>
              <p className="mt-2 text-sm">यासाठी Cyclicity (चक्रवाढ) चा नियम वापरतात. बहुतेक अंकांची Cyclicity 4 असते. त्यामुळे आपल्याला घातांकाला 4 ने भागून बाकी काढावी लागते.</p>
              <div className="mt-2 text-sm bg-blue-100 p-3 rounded">
                <strong>प्रश्न:</strong> 32<sup>(32<sup>32</sup>)</sup> चा एकक अंक काय असेल?<br/>
                <strong>स्पष्टीकरण:</strong><br/>
                पाया (Base) 32 चा एकक अंक 2 आहे. 2 ची Cyclicity 4 आहे.<br/>
                आपल्याला घातांक (32<sup>32</sup>) ला 4 ने भागायचे आहे.<br/>
                32 ला 4 ने पूर्ण भाग जातो (बाकी 0).<br/>
                जेव्हा बाकी 0 असते, तेव्हा आपण घात 4 मानतो.<br/>
                म्हणून, 2<sup>4</sup> = 16. एकक अंक = 6.<br/>
                <strong>उत्तर: 6</strong>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <h4 className="font-bold text-blue-800 text-lg">3. विषम घातांकांचा टॉवर</h4>
              <div className="mt-2 text-sm bg-blue-100 p-3 rounded">
                <strong>प्रश्न:</strong> 13<sup>(14<sup>15</sup>)</sup> चा एकक अंक काय?<br/>
                <strong>स्पष्टीकरण:</strong><br/>
                पाया 13 चा एकक अंक 3 आहे. Cyclicity 4 आहे.<br/>
                घातांक 14<sup>15</sup> ला 4 ने भागा: 14 ≡ 2 (mod 4).<br/>
                म्हणजेच 2<sup>15</sup> ला 4 ने भागायचे आहे. 2<sup>15</sup> मध्ये 2 चा गुणाकार अनेक वेळा आहे, त्यामुळे त्याला 4 ने पूर्ण भाग जातो (बाकी 0).<br/>
                बाकी 0 म्हणजे घात 4. ➔ 3<sup>4</sup> = 81.<br/>
                <strong>उत्तर: 1</strong>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "11. सराव: 125 Master उदाहरणे (Tricks)",
      icon: Lightbulb,
      content: (
        <div className="space-y-6 text-slate-700 leading-relaxed">
          <p className="text-lg font-medium text-slate-900">संपूर्ण Number System च्या ट्रिक्स वापरून सोडवलेली १२५ सर्वात महत्त्वाची (Master) उदाहरणे.</p>
          
          <div className="grid grid-cols-1 gap-4">
            {practiceQuestions.map((ex, i) => (
              <div key={i} className="p-4 bg-white border border-slate-200 rounded-lg shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="bg-blue-600 text-white font-bold rounded-full w-8 h-8 flex items-center justify-center shrink-0">{i + 1}</div>
                  <div className="space-y-2 w-full">
                    <h4 className="font-bold text-slate-800">प्रश्न: {ex.q}</h4>
                    <div className="bg-blue-50 p-3 rounded-md border border-blue-100">
                      <p className="font-semibold text-blue-800 text-sm mb-1">💡 Trick ({ex.trickTitle}):</p>
                      <p className="text-sm leading-relaxed">{ex.trickDesc}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="max-w-6xl mx-auto pb-10 flex flex-col md:flex-row gap-6">
      {/* Sidebar / Tabs */}
      <div className="w-full md:w-80 shrink-0 space-y-4">
        <div className="flex items-center gap-3 mb-6">
          <Button variant="outline" size="icon" onClick={() => navigate("/topics")}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2 className="text-xl font-bold tracking-tight">Number System</h2>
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
