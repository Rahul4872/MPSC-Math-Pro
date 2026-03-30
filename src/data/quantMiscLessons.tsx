import React from "react";
import { Calculator, FunctionSquare, Sigma, Zap, Layers, Network, Lightbulb, Clock, CalendarDays } from "lucide-react";
import { quantMiscPracticeQuestions } from "./quantMiscPractice";

export const quantMiscLessons = [
  {
    title: "1. वयावरील उदाहरणे (Advanced Ages)",
    icon: FunctionSquare,
    content: (
      <div className="space-y-6 text-slate-700 leading-relaxed">
        <p className="text-lg font-medium text-slate-900">वयावरील उदाहरणे सोडवण्याचे ५० प्रगत नियम आणि ट्रिक्स (Basic to Extreme Advanced)</p>
        
        <div className="space-y-6">
          {/* Category 1 */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <h4 className="font-bold text-blue-800 text-lg mb-3">भाग १: मूलभूत नियम (Basic Rules)</h4>
            <ul className="list-decimal pl-5 space-y-3 text-sm">
              <li><strong>वर्तमान वय:</strong> नेहमी 'x' मानून सुरुवात करा. <br/><span className="text-slate-500">उदा. रामचे आजचे वय = x.</span></li>
              <li><strong>भविष्यातील वय:</strong> 't' वर्षांनंतर वय = x + t. <br/><span className="text-slate-500">उदा. रामचे 5 वर्षांनंतरचे वय = x + 5.</span></li>
              <li><strong>भूतकाळातील वय:</strong> 't' वर्षांपूर्वी वय = x - t. <br/><span className="text-slate-500">उदा. रामचे 3 वर्षांपूर्वीचे वय = x - 3.</span></li>
              <li><strong>फरक समान:</strong> दोन व्यक्तींच्या वयातील फरक नेहमी समान असतो. (भूतकाळ, वर्तमान, भविष्य). <br/><span className="text-slate-500">उदा. आज फरक 5 वर्षे असेल, तर 10 वर्षांनंतरही फरक 5 वर्षेच राहील.</span></li>
              <li><strong>मोठा/लहान:</strong> जर A हा B पेक्षा 't' वर्षांनी मोठा असेल, तर A - B = t. <br/><span className="text-slate-500">उदा. A हा B पेक्षा 4 वर्षांनी मोठा आहे ➔ A - B = 4.</span></li>
              <li><strong>लहान/मोठा:</strong> जर A हा B पेक्षा 't' वर्षांनी लहान असेल, तर B - A = t. <br/><span className="text-slate-500">उदा. A हा B पेक्षा 2 वर्षांनी लहान आहे ➔ B - A = 2.</span></li>
              <li><strong>एकूण फरक:</strong> 't' वर्षांपूर्वी आणि 't' वर्षांनंतर मधील एकूण वेळेचा फरक 2t असतो. <br/><span className="text-slate-500">उदा. 5 वर्षांपूर्वी आणि 5 वर्षांनंतर मधील फरक = 10 वर्षे.</span></li>
              <li><strong>जन्माचे वय:</strong> जन्माच्या वेळी व्यक्तीचे वय 0 वर्षे असते. <br/><span className="text-slate-500">उदा. A आज 20 वर्षांचा आहे, तर त्याच्या जन्माच्या वेळी त्याचे वय 0 होते.</span></li>
              <li><strong>दुप्पट/तिप्पट:</strong> जर A चे वय B च्या दुप्पट असेल, तर A:B = 2:1. <br/><span className="text-slate-500">उदा. वडिलांचे वय मुलाच्या तिप्पट आहे ➔ वडील:मुलगा = 3:1.</span></li>
              <li><strong>अपूर्णांक पट:</strong> जर A चे वय B च्या 3/4 असेल, तर A:B = 3:4. <br/><span className="text-slate-500">उदा. A चे वय B च्या 2/5 आहे ➔ A:B = 2:5.</span></li>
            </ul>
          </div>

          {/* Category 2 */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <h4 className="font-bold text-blue-800 text-lg mb-3">भाग २: गुणोत्तर आणि प्रमाण ट्रिक्स (Ratio Tricks)</h4>
            <ul className="list-decimal pl-5 space-y-3 text-sm" start={11}>
              <li><strong>Cross Multiplication Method:</strong> 1 युनिट = [t × (c - d)] ÷ |ad - bc|. (समीकरण न मांडता वय काढण्यासाठी). <br/><span className="text-slate-500">उदा. आज 3:4, 10 वर्षानंतर 4:5 ➔ 1 युनिट = [10(4-5)] / |15-16| = 10.</span></li>
              <li><strong>Difference Equalization:</strong> गुणोत्तरांमधील उभा फरक समान करण्यासाठी आडव्या फरकाने तिरकस गुणणे. <br/><span className="text-slate-500">उदा. 1:3 (फरक 2) आणि 1:2 (फरक 1) ➔ 1:2 ला 2 ने गुणा = 2:4.</span></li>
              <li><strong>गुणोत्तर व बेरीज:</strong> वयाचे गुणोत्तर a:b आणि बेरीज S असल्यास, 1 युनिट = S / (a+b). <br/><span className="text-slate-500">उदा. गुणोत्तर 2:3, बेरीज 50 ➔ 1 युनिट = 50/5 = 10.</span></li>
              <li><strong>गुणोत्तर व फरक:</strong> वयाचे गुणोत्तर a:b आणि फरक D असल्यास, 1 युनिट = D / (a-b). <br/><span className="text-slate-500">उदा. गुणोत्तर 5:3, फरक 10 ➔ 1 युनिट = 10/2 = 5.</span></li>
              <li><strong>गुणोत्तर व गुणाकार:</strong> वयाचे गुणोत्तर a:b आणि गुणाकार P असल्यास, 1 युनिट = √(P / ab). <br/><span className="text-slate-500">उदा. गुणोत्तर 2:3, गुणाकार 54 ➔ 1 युनिट = √(54/6) = √9 = 3.</span></li>
              <li><strong>वेळेचा फरक:</strong> भूतकाळातील गुणोत्तर आणि भविष्यातील गुणोत्तर दिले असल्यास, वेळेचा फरक दोन्हीची बेरीज असतो. <br/><span className="text-slate-500">उदा. 4 वर्षांपूर्वी आणि 6 वर्षांनंतर ➔ एकूण फरक 10 वर्षे.</span></li>
              <li><strong>एकूण बेरीज वाटणे:</strong> A, B, C च्या वयाचे गुणोत्तर a:b:c असल्यास, A चे वय = [a / (a+b+c)] × एकूण बेरीज. <br/><span className="text-slate-500">उदा. 1:2:3 आणि बेरीज 60 ➔ A = (1/6)×60 = 10.</span></li>
              <li><strong>एकत्रित गुणोत्तर:</strong> जर A:B = a:b आणि B:C = c:d, तर A:B:C = ac : bc : bd. <br/><span className="text-slate-500">उदा. A:B=1:2, B:C=3:4 ➔ A:B:C = 3:6:8.</span></li>
              <li><strong>टक्केवारी गुणोत्तर (जास्त):</strong> A हा B पेक्षा 25% मोठा आहे ➔ A:B = 125:100 = 5:4. <br/><span className="text-slate-500">उदा. A हा B पेक्षा 50% मोठा आहे ➔ 150:100 = 3:2.</span></li>
              <li><strong>टक्केवारी गुणोत्तर (कमी):</strong> A हा B पेक्षा 20% लहान आहे ➔ A:B = 80:100 = 4:5. <br/><span className="text-slate-500">उदा. A हा B पेक्षा 25% लहान आहे ➔ 75:100 = 3:4.</span></li>
            </ul>
          </div>

          {/* Category 3 */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <h4 className="font-bold text-blue-800 text-lg mb-3">भाग ३: सरासरी वयावरील ट्रिक्स (Average Age Tricks)</h4>
            <ul className="list-decimal pl-5 space-y-3 text-sm" start={21}>
              <li><strong>एकूण बेरीज:</strong> n व्यक्तींचे सरासरी वय A असल्यास, वयाची एकूण बेरीज = n × A. <br/><span className="text-slate-500">उदा. 5 जणांची सरासरी 20 ➔ एकूण बेरीज = 100.</span></li>
              <li><strong>भविष्यातील सरासरी:</strong> x वर्षांनंतर n व्यक्तींची सरासरी A + x होते. <br/><span className="text-slate-500">उदा. आज सरासरी 25 आहे, 3 वर्षांनंतर सरासरी 28 होईल.</span></li>
              <li><strong>भूतकाळातील सरासरी:</strong> x वर्षांपूर्वी n व्यक्तींची सरासरी A - x होती. <br/><span className="text-slate-500">उदा. आज सरासरी 30 आहे, 5 वर्षांपूर्वी सरासरी 25 होती.</span></li>
              <li><strong>नवीन बाळ:</strong> कुटुंबात नवीन बाळ जन्मल्यास, बाळाचे वय 0 मानून सरासरी काढली जाते. <br/><span className="text-slate-500">उदा. 4 जणांची बेरीज 80, बाळ जन्मले ➔ 5 जणांची सरासरी = 80/5 = 16.</span></li>
              <li><strong>नवीन व्यक्ती (वाढ):</strong> नवीन व्यक्ती आल्याने सरासरी वाढल्यास: नवीन व्यक्तीचे वय = जुनी सरासरी + (एकूण व्यक्ती × सरासरीतील वाढ). <br/><span className="text-slate-500">उदा. 10 जणांची सरासरी 15, शिक्षक आल्याने सरासरी 1 ने वाढली ➔ शिक्षक = 15 + (11×1) = 26.</span></li>
              <li><strong>नवीन व्यक्ती (घट):</strong> नवीन व्यक्ती आल्याने सरासरी कमी झाल्यास: नवीन व्यक्तीचे वय = जुनी सरासरी - (एकूण व्यक्ती × सरासरीतील घट). <br/><span className="text-slate-500">उदा. 10 जणांची सरासरी 20, नवीन मुलामुळे 1 ने घटली ➔ नवीन मुलगा = 20 - (11×1) = 9.</span></li>
              <li><strong>व्यक्ती गेल्यावर (वाढ):</strong> व्यक्ती सोडून गेल्यावर सरासरी वाढल्यास: गेलेल्या व्यक्तीचे वय = जुनी सरासरी - (उरलेले व्यक्ती × सरासरीतील वाढ). <br/><span className="text-slate-500">उदा. 5 जणांची सरासरी 20, 1 गेल्याने सरासरी 21 झाली ➔ गेलेला = 20 - (4×1) = 16.</span></li>
              <li><strong>व्यक्ती गेल्यावर (घट):</strong> व्यक्ती सोडून गेल्यावर सरासरी कमी झाल्यास: गेलेल्या व्यक्तीचे वय = जुनी सरासरी + (उरलेले व्यक्ती × सरासरीतील घट). <br/><span className="text-slate-500">उदा. 5 जणांची सरासरी 20, 1 गेल्याने सरासरी 19 झाली ➔ गेलेला = 20 + (4×1) = 24.</span></li>
              <li><strong>बदली (Replacement):</strong> एका व्यक्तीच्या जागी दुसरी व्यक्ती आल्यास: नवीन व्यक्तीचे वय = जुन्या व्यक्तीचे वय ± (एकूण व्यक्ती × सरासरीतील बदल). <br/><span className="text-slate-500">उदा. 20 वर्षाच्या मुलाऐवजी नवीन आल्याने 10 जणांची सरासरी 2 ने वाढली ➔ नवीन = 20 + (10×2) = 40.</span></li>
              <li><strong>लग्नाची सरासरी:</strong> लग्नाच्या वेळी सरासरी A होती, t वर्षांनंतर जोडप्याची बेरीज = 2 × (A + t). <br/><span className="text-slate-500">उदा. लग्नावेळी सरासरी 24, 5 वर्षानंतर बेरीज = 2×(24+5) = 58.</span></li>
            </ul>
          </div>

          {/* Category 4 */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <h4 className="font-bold text-blue-800 text-lg mb-3">भाग ४: पटीवरील ट्रिक्स (Multiplicative 'N times' Tricks)</h4>
            <ul className="list-decimal pl-5 space-y-3 text-sm" start={31}>
              <li><strong>"n पट" सूत्र:</strong> जर आज A हा B च्या n पट असेल आणि t वर्षांनंतर m पट होईल, तर B चे आजचे वय = t(m-1) / (n-m). <br/><span className="text-slate-500">उदा. आज 3 पट, 10 वर्षानंतर 2 पट ➔ B = 10(2-1)/(3-2) = 10.</span></li>
              <li><strong>भूतकाळातील पट:</strong> जर t वर्षांपूर्वी A हा B च्या n पट होता आणि आज m पट आहे, तर B चे आजचे वय = [t(n-1) / (n-m)] × m. <br/><span className="text-slate-500">उदा. 5 वर्षांपूर्वी 4 पट, आज 3 पट ➔ B = [5(4-1)/(4-3)] × 1 = 15.</span></li>
              <li><strong>समान पट:</strong> A च्या वयाची दुप्पट = B च्या वयाची तिप्पट (2A = 3B) ➔ A:B = 3:2. <br/><span className="text-slate-500">उदा. 4A = 5B ➔ A:B = 5:4.</span></li>
              <li><strong>व्यस्त पट:</strong> A चे वय B च्या वयाच्या 1/n पट आहे ➔ A:B = 1:n. <br/><span className="text-slate-500">उदा. A चे वय B च्या 1/4 आहे ➔ A:B = 1:4.</span></li>
              <li><strong>पट आणि बेरीज:</strong> A चे वय B च्या n पट आहे आणि बेरीज S आहे ➔ B = S / (n+1). <br/><span className="text-slate-500">उदा. A हा B च्या 4 पट आहे, बेरीज 50 ➔ B = 50/(4+1) = 10.</span></li>
              <li><strong>पट आणि फरक:</strong> A चे वय B च्या n पट आहे आणि फरक D आहे ➔ B = D / (n-1). <br/><span className="text-slate-500">उदा. A हा B च्या 3 पट आहे, फरक 20 ➔ B = 20/(3-1) = 10.</span></li>
              <li><strong>पटीपेक्षा जास्त:</strong> A चे वय B च्या n पट पेक्षा x ने जास्त आहे ➔ A = nB + x. <br/><span className="text-slate-500">उदा. A चे वय B च्या दुप्पट पेक्षा 5 ने जास्त आहे ➔ A = 2B + 5.</span></li>
              <li><strong>पटीपेक्षा कमी:</strong> A चे वय B च्या n पट पेक्षा x ने कमी आहे ➔ A = nB - x. <br/><span className="text-slate-500">उदा. A चे वय B च्या तिप्पट पेक्षा 2 ने कमी आहे ➔ A = 3B - 2.</span></li>
              <li><strong>वर्ग पट:</strong> वडिलांचे वय मुलाच्या वयाच्या वर्गाइतके (Square) आहे ➔ F = S². (पर्यायांवरून सोडवा). <br/><span className="text-slate-500">उदा. मुलगा 6, वडील 36 (6²).</span></li>
              <li><strong>संयुक्त पट:</strong> जर A चे वय B च्या x/y पट आणि B चे वय C च्या p/q पट असेल, तर A:B:C = xp : yp : yq. <br/><span className="text-slate-500">उदा. A=1/2 B, B=2/3 C ➔ A:B:C = 1×2 : 2×2 : 2×3 = 2:4:6 = 1:2:3.</span></li>
            </ul>
          </div>

          {/* Category 5 */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <h4 className="font-bold text-blue-800 text-lg mb-3">भाग ५: अत्यंत प्रगत आणि तार्किक ट्रिक्स (Extreme Advanced & Logical)</h4>
            <ul className="list-decimal pl-5 space-y-3 text-sm" start={41}>
              <li><strong>समान लहान/मोठा:</strong> A हा B पेक्षा जेवढा मोठा आहे, तेवढाच C पेक्षा लहान आहे ➔ 2A = B + C ➔ A = (B + C) / 2. <br/><span className="text-slate-500">उदा. राम शामपेक्षा जेवढा मोठा, तेवढाच हरीपेक्षा लहान. शाम+हरी=50 ➔ राम=25.</span></li>
              <li><strong>जन्मावेळचे वय:</strong> "A चे वय त्याच्या जन्माच्या वेळी B च्या आजच्या वयाइतके होते" ➔ A चे आजचे वय = 2 × B चे आजचे वय. <br/><span className="text-slate-500">उदा. वडिलांचे वय मुलाच्या जन्मावेळी मुलाच्या आजच्या वयाइतके होते. मुलगा 20 ➔ वडील 40.</span></li>
              <li><strong>बेरीज आणि फरक:</strong> दोन व्यक्तींच्या वयांची बेरीज त्यांच्या फरकाच्या n पट आहे ➔ A:B = (n+1):(n-1). <br/><span className="text-slate-500">उदा. बेरीज फरकाच्या 5 पट आहे ➔ A:B = (5+1):(5-1) = 6:4 = 3:2.</span></li>
              <li><strong>अंक उलट करणे (फरक):</strong> वयाचे अंक उलट केल्यावर मिळणारे वय (उदा. 25 आणि 52): त्यांच्या वयातील फरक नेहमी 9 च्या पटीत असतो (9 × अंकांतील फरक). <br/><span className="text-slate-500">उदा. 52 - 25 = 27 (9 × 3).</span></li>
              <li><strong>अंक उलट करणे (बेरीज):</strong> वयाचे अंक उलट केल्यावर मिळणारे वय: त्यांच्या वयाची बेरीज नेहमी 11 च्या पटीत असते (11 × अंकांची बेरीज). <br/><span className="text-slate-500">उदा. 52 + 25 = 77 (11 × 7).</span></li>
              <li><strong>वर्ग आणि घन:</strong> A चे वय पूर्ण वर्ग संख्या आहे आणि पुढील वर्षी पूर्ण घन संख्या होईल ➔ A चे वय 26 वर्षे (26-1=25 वर्ग, 26+1=27 घन). <br/><span className="text-slate-500">उदा. मागील वर्षी वर्ग (25) आणि पुढील वर्षी घन (27) ➔ आजचे वय 26.</span></li>
              <li><strong>मूळ संख्या (Prime):</strong> A चे वय मूळ संख्या आहे: अशा प्रश्नांत पर्यायांवरून (Option Elimination) सोडवणे सर्वात सोपे जाते. <br/><span className="text-slate-500">उदा. वय मूळ संख्या आहे आणि 2 वर्षांनी वर्ग होईल ➔ वय 7 (7+2=9).</span></li>
              <li><strong>समांतर श्रेणी (AP):</strong> A, B, C ची वये समांतर श्रेणीत आहेत ➔ 2B = A + C. <br/><span className="text-slate-500">उदा. वये 10, 15, 20 आहेत ➔ 2(15) = 10 + 20.</span></li>
              <li><strong>भूमितीय श्रेणी (GP):</strong> A, B, C ची वये भूमितीय श्रेणीत आहेत ➔ B² = A × C. <br/><span className="text-slate-500">उदा. वये 4, 8, 16 आहेत ➔ 8² = 4 × 16.</span></li>
              <li><strong>सर्वात जलद पद्धत (Option Elimination):</strong> वयाची कोणतीही अत्यंत कठीण उदाहरणे सोडवण्याची सर्वात जलद पद्धत म्हणजे दिलेल्या अटी (Conditions) थेट पर्यायांमध्ये (Options) टाकून तपासणे. समीकरण मांडण्याची गरज पडत नाही. <br/><span className="text-slate-500">उदा. "10 वर्षांनंतर वय दुप्पट होईल" ➔ पर्याय 10 तपासा: 10+10 = 20 (दुप्पट झाले).</span></li>
            </ul>
          </div>
        </div>
      </div>
    )
  },
  {
    title: "2. मिश्रण आणि प्रमाण (Mixture & Alligation)",
    icon: Layers,
    content: (
      <div className="space-y-6 text-slate-700 leading-relaxed">
        <p className="text-lg font-medium text-slate-900">मिश्रण आणि Alligation च्या अत्यंत प्रगत ट्रिक्स</p>
        
        <div className="space-y-4">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <h4 className="font-bold text-blue-800 text-lg">1. Alligation Rule (अॅलिगेशन नियम)</h4>
            <p className="mt-2 text-sm">दोन वेगवेगळ्या किमतीच्या/प्रमाणाच्या वस्तू एकत्र करून नवीन मिश्रण तयार केले जाते, तेव्हा त्यांचे प्रमाण काढण्यासाठी.</p>
            <div className="bg-white p-3 border rounded mt-2 font-mono text-blue-700 text-center text-sm">
              स्वस्त (C) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; महाग (D)<br/>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; मिश्रण (M)<br/>
              (D - M) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; (M - C)
            </div>
            <p className="text-sm mt-2 font-semibold">गुणोत्तर = (D - M) : (M - C)</p>
            <p className="text-sm mt-1"><span className="text-slate-500">उदा. 40 रु/किलो आणि 60 रु/किलो तांदूळ एकत्र करून 50 रु/किलो मिश्रण बनवायचे असल्यास: (60-50) : (50-40) = 10:10 = 1:1 प्रमाणात मिसळावे.</span></p>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <h4 className="font-bold text-blue-800 text-lg">2. Repeated Dilution Formula (पुन्हा पुन्हा मिश्रण बदलणे)</h4>
            <p className="mt-2 text-sm">एका पात्रातून 'x' लिटर शुद्ध द्रव (उदा. दूध) काढून तेवढेच पाणी टाकले, आणि ही प्रक्रिया 'n' वेळा केली, तर शेवटी उरलेले शुद्ध द्रव:</p>
            <div className="bg-white p-3 border rounded mt-2 font-mono text-blue-700 text-sm">
              Final Quantity = Initial Quantity × (1 - x / Initial)<sup>n</sup>
            </div>
            <p className="text-sm mt-2"><span className="text-slate-500">उदा. 50 लिटर दुधातून 5 लिटर दूध काढून पाणी टाकले. ही प्रक्रिया 2 वेळा केली. ➔ Final Milk = 50 × (1 - 5/50)² = 50 × (9/10)² = 50 × 0.81 = 40.5 लिटर.</span></p>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <h4 className="font-bold text-blue-800 text-lg">3. नफा मिळवण्यासाठी पाणी मिसळणे (Free Water Trick)</h4>
            <p className="mt-2 text-sm">जर दुधात पाणी मिसळून ते खरेदी किमतीलाच (Cost Price) विकले आणि P% नफा झाला, तर:</p>
            <div className="bg-white p-3 border rounded mt-2 font-mono text-blue-700 text-sm">
              दूध : पाणी = 100 : P
            </div>
            <p className="text-sm mt-2"><span className="text-slate-500">उदा. खरेदी किमतीलाच दूध विकून 25% नफा हवा असल्यास, दूध:पाणी = 100:25 = 4:1 प्रमाणात मिसळावे.</span></p>
          </div>
        </div>
      </div>
    )
  },
  {
    title: "3. भागीदारी (Partnership Advanced)",
    icon: Network,
    content: (
      <div className="space-y-6 text-slate-700 leading-relaxed">
        <p className="text-lg font-medium text-slate-900">भागीदारीवरील प्रगत नियम आणि Active/Sleeping Partner</p>
        
        <div className="space-y-4">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <h4 className="font-bold text-blue-800 text-lg">1. Basic & Variable Investment</h4>
            <p className="mt-2 text-sm">नफ्याचे गुणोत्तर हे नेहमी गुंतवणूक आणि वेळेच्या गुणाकाराच्या प्रमाणात असते.</p>
            <div className="bg-white p-3 border rounded mt-2 font-mono text-blue-700 text-sm">
              Profit Ratio = (I₁ × T₁) : (I₂ × T₂) : (I₃ × T₃)
            </div>
            <p className="mt-2 text-sm"><span className="text-slate-500">उदा. A ने 10k रु. 12 महिन्यांसाठी आणि B ने 20k रु. 6 महिन्यांसाठी गुंतवले ➔ Profit Ratio = (10k × 12) : (20k × 6) = 120k : 120k = 1:1.</span></p>
            <p className="mt-2 text-sm">जर गुंतवणूक बदलत असेल, तर प्रत्येक कालावधीसाठी वेगळा गुणाकार करून बेरीज करा.</p>
            <p className="mt-1 text-sm"><span className="text-slate-500">उदा. A ने 4 महिने 10k, नंतर 8 महिने 15k गुंतवले ➔ एकूण गुंतवणूक = (10k × 4) + (15k × 8) = 40k + 120k = 160k.</span></p>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <h4 className="font-bold text-blue-800 text-lg">2. Active and Sleeping Partner</h4>
            <p className="mt-2 text-sm">Active Partner (सक्रिय भागीदार) व्यवसायाचे व्यवस्थापन करतो, त्यामुळे त्याला एकूण नफ्यातील काही टक्केवारी (उदा. 10%) आधीच दिली जाते.</p>
            <ul className="list-disc pl-5 mt-2 text-sm space-y-1">
              <li>उरलेला नफा (90%) त्यांच्या गुंतवणुकीच्या प्रमाणात वाटला जातो.</li>
              <li>Active Partner चा एकूण वाटा = (व्यवस्थापनाचा वाटा) + (गुंतवणुकीनुसार मिळालेला वाटा).</li>
            </ul>
            <p className="mt-2 text-sm"><span className="text-slate-500">उदा. एकूण नफा 1000 रु. आहे. A सक्रिय भागीदार असल्याने त्याला 10% (100 रु.) मिळतात. उरलेले 900 रु. A आणि B मध्ये 1:1 प्रमाणात (450-450) वाटले. ➔ A चा एकूण वाटा = 100 + 450 = 550 रु.</span></p>
          </div>
        </div>
      </div>
    )
  },
  {
    title: "4. दिनदर्शिका (Calendar Master Rules)",
    icon: CalendarDays,
    content: (
      <div className="space-y-6 text-slate-700 leading-relaxed">
        <p className="text-lg font-medium text-slate-900">कोणत्याही तारखेचा वार सेकंदात काढण्याच्या ट्रिक्स</p>
        
        <div className="space-y-4">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <h4 className="font-bold text-blue-800 text-lg">1. Magic Code Method (कोणतीही तारीख काढण्यासाठी)</h4>
            <p className="mt-2 text-sm">सूत्र: <strong>(Date + Month Code + Year + Leap Year + Century Code) ÷ 7</strong></p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
              <div className="bg-white p-3 border rounded text-sm">
                <p className="font-bold text-blue-700 border-b pb-1 mb-2">Month Codes (महिना कोड)</p>
                <p>Jan: 0 (Leap: 6)</p>
                <p>Feb: 3 (Leap: 2)</p>
                <p>Mar: 3, Apr: 6, May: 1</p>
                <p>Jun: 4, Jul: 6, Aug: 2</p>
                <p>Sep: 5, Oct: 0, Nov: 3, Dec: 5</p>
                <p className="mt-1 text-xs text-slate-500">Trick: 033 - 614 - 625 - 035</p>
              </div>
              <div className="bg-white p-3 border rounded text-sm">
                <p className="font-bold text-blue-700 border-b pb-1 mb-2">Century Codes (शतक कोड)</p>
                <p>1600-1699: 6</p>
                <p>1700-1799: 4</p>
                <p>1800-1899: 2</p>
                <p>1900-1999: 0</p>
                <p>2000-2099: 6</p>
                <p className="mt-1 text-xs text-slate-500">Trick: 6-4-2-0 (पुन्हा पुन्हा)</p>
              </div>
            </div>
            <div className="mt-3 text-sm bg-blue-100 p-3 rounded">
              <strong>Day Codes:</strong> 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat.<br/><br/>
              <strong>उदा. 15 ऑगस्ट 1947:</strong><br/>
              Date=15, Month(Aug)=2, Year=47, Leap(47÷4)=11, Century(1900)=0.<br/>
              Total = 15 + 2 + 47 + 11 + 0 = 75.<br/>
              75 ÷ 7 = बाकी 5. 5 म्हणजे <strong>शुक्रवार (Friday)</strong>.
            </div>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <h4 className="font-bold text-blue-800 text-lg">2. Calendar Repetition (कॅलेंडरची पुनरावृत्ती)</h4>
            <p className="mt-2 text-sm">दिलेल्या वर्षाला 4 ने भागा आणि बाकी (Remainder) तपासा:</p>
            <ul className="list-disc pl-5 mt-2 text-sm space-y-2 font-mono">
              <li>बाकी 0 (Leap Year) ➔ + 28 वर्षे <br/><span className="text-slate-500 font-sans">उदा. 2024 (बाकी 0) ➔ 2024 + 28 = 2052 मध्ये पुनरावृत्ती होईल.</span></li>
              <li>बाकी 1 (Leap + 1) ➔ + 6 वर्षे <br/><span className="text-slate-500 font-sans">उदा. 2025 (बाकी 1) ➔ 2025 + 6 = 2031 मध्ये पुनरावृत्ती होईल.</span></li>
              <li>बाकी 2 किंवा 3 (Leap + 2/3) ➔ + 11 वर्षे <br/><span className="text-slate-500 font-sans">उदा. 2026 (बाकी 2) ➔ 2026 + 11 = 2037 मध्ये पुनरावृत्ती होईल.</span></li>
            </ul>
          </div>
        </div>
      </div>
    )
  },
  {
    title: "5. घड्याळ (Clock Advanced Rules)",
    icon: Clock,
    content: (
      <div className="space-y-6 text-slate-700 leading-relaxed">
        <p className="text-lg font-medium text-slate-900">घड्याळाचे कोन, आरशातील प्रतिमा आणि ओव्हरलॅप ट्रिक्स</p>
        
        <div className="space-y-4">
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <h4 className="font-bold text-blue-800 text-lg">1. Angle Formula (कोन काढणे)</h4>
            <div className="bg-white p-3 border rounded mt-2 font-mono text-blue-700 text-sm">
              Angle = |30H - 5.5M|
            </div>
            <p className="text-sm mt-2">जर उत्तर 180° पेक्षा जास्त आले, तर ते 360° मधून वजा करा (Reflex Angle).</p>
            <p className="text-sm mt-1"><span className="text-slate-500">उदा. 4 वाजून 20 मिनिटे (4:20) ➔ |30(4) - 5.5(20)| = |120 - 110| = 10°.</span></p>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <h4 className="font-bold text-blue-800 text-lg">2. Coincide, Opposite & Right Angle (काटे एकावर एक, विरुद्ध, काटकोन)</h4>
            <p className="mt-2 text-sm">H वाजून M मिनिटांनी काटे विशिष्ट स्थितीत येण्यासाठी सूत्र:</p>
            <ul className="list-disc pl-5 mt-2 text-sm space-y-3">
              <li><strong>0° (एकावर एक):</strong> M = (60/11) × H <br/><span className="text-slate-500">उदा. 3 ते 4 च्या दरम्यान ➔ M = (60/11) × 3 = 180/11 = 16.36 मिनिटांनी (3:16:21).</span></li>
              <li><strong>180° (विरुद्ध दिशा):</strong> M = (60/11) × (H ± 6) <br/><span className="text-xs text-slate-500">(H &lt; 6 असल्यास +6 करा, H &gt; 6 असल्यास -6 करा)</span> <br/><span className="text-slate-500">उदा. 2 ते 3 च्या दरम्यान ➔ M = (60/11) × (2+6) = 480/11 = 43.63 मिनिटांनी (2:43:38).</span></li>
              <li><strong>90° (काटकोन):</strong> M = (60/11) × (H ± 3) <br/><span className="text-xs text-slate-500">(एका तासात 2 वेळा काटकोन होतो)</span> <br/><span className="text-slate-500">उदा. 4 ते 5 च्या दरम्यान ➔ M = (60/11) × (4-3) = 60/11 = 5.45 मिनिटांनी आणि M = (60/11) × (4+3) = 420/11 = 38.18 मिनिटांनी.</span></li>
            </ul>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
            <h4 className="font-bold text-blue-800 text-lg">3. Mirror & Water Image (आरसा आणि पाण्यातील प्रतिमा)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              <div className="bg-white p-3 border rounded text-sm">
                <p className="font-bold text-blue-700 border-b pb-1 mb-2">Mirror Image (आरसा)</p>
                <p>दिलेली वेळ <strong>11:60</strong> किंवा <strong>23:60</strong> मधून वजा करा.</p>
                <p className="mt-2"><span className="text-slate-500">उदा. 8:20 ची प्रतिमा = 11:60 - 8:20 = 3:40</span></p>
              </div>
              <div className="bg-white p-3 border rounded text-sm">
                <p className="font-bold text-blue-700 border-b pb-1 mb-2">Water Image (पाणी)</p>
                <p>दिलेली वेळ <strong>18:30</strong> किंवा <strong>17:90</strong> मधून वजा करा.</p>
                <p className="mt-2"><span className="text-slate-500">उदा. 10:15 ची प्रतिमा = 18:30 - 10:15 = 8:15</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  },
  {
    title: "6. सराव: 25 Master Advanced Questions",
    icon: Lightbulb,
    content: (
      <div className="space-y-6 text-slate-700 leading-relaxed">
        <p className="text-lg font-medium text-slate-900">सर्व प्रगत ट्रिक्स वापरून सोडवलेली 25 अत्यंत महत्त्वाची उदाहरणे.</p>
        
        <div className="grid grid-cols-1 gap-4">
          {quantMiscPracticeQuestions.map((ex, i) => (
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
