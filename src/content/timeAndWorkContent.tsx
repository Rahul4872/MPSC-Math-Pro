import React from "react";

export const timeAndWorkContent = (
  <div className="space-y-8 text-slate-700 leading-relaxed">
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-2xl font-bold text-slate-900 mb-4">काळ आणि काम (Time and Work) - प्रगत नियम आणि ट्रिक्स</h2>
      <p className="mb-4 text-slate-600">
        काळ आणि काम या विषयावर परीक्षेत हमखास प्रश्न विचारले जातात. खालील प्रगत नियम (Rules) आणि ट्रिक्स वापरून तुम्ही हे प्रश्न सेकंदात सोडवू शकता.
      </p>

      <div className="space-y-6">
        {/* Rules Section */}
        <div>
          <h3 className="text-xl font-bold text-blue-800 mb-4">महत्त्वाचे नियम आणि ट्रिक्स (Important Rules & Tricks)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h4 className="font-bold text-blue-900 mb-2">1. मूलभूत सूत्र (Basic Formula)</h4>
              <p className="text-sm">जर A ला एक काम करण्यासाठी <span className="font-semibold">x</span> दिवस लागत असतील, तर A चे 1 दिवसाचे काम = <span className="font-semibold">1/x</span>.</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h4 className="font-bold text-blue-900 mb-2">2. दोघांचे मिळून काम (Two Persons)</h4>
              <p className="text-sm">जर A एक काम x दिवसांत आणि B तेच काम y दिवसांत करत असेल, तर दोघे मिळून ते काम <span className="font-semibold">(x × y) / (x + y)</span> दिवसांत पूर्ण करतील.</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h4 className="font-bold text-blue-900 mb-2">3. तिघांचे मिळून काम (Three Persons)</h4>
              <p className="text-sm">जर A, B, आणि C अनुक्रमे x, y, आणि z दिवसांत काम करत असतील, तर तिघे मिळून: <br/><span className="font-semibold">(x × y × z) / (xy + yz + zx)</span> दिवसांत काम पूर्ण करतील.</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h4 className="font-bold text-blue-900 mb-2">4. कार्यक्षमता (Efficiency)</h4>
              <p className="text-sm">कार्यक्षमता ही वेळेच्या व्यस्त प्रमाणात (Inversely Proportional) असते. <br/>जर A ची कार्यक्षमता B च्या दुप्पट असेल (2:1), तर A ला B पेक्षा अर्धा वेळ (1:2) लागेल.</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h4 className="font-bold text-blue-900 mb-2">5. MDH सूत्र (Chain Rule)</h4>
              <p className="text-sm"><span className="font-semibold">(M₁ × D₁ × H₁) / W₁ = (M₂ × D₂ × H₂) / W₂</span><br/>M = माणसे, D = दिवस, H = तास, W = काम.</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h4 className="font-bold text-blue-900 mb-2">6. मजुरीची वाटणी (Wages)</h4>
              <p className="text-sm">मजुरी नेहमी <span className="font-semibold">केलेल्या कामाच्या</span> किंवा <span className="font-semibold">कार्यक्षमतेच्या (Efficiency)</span> गुणोत्तरात वाटली जाते, वेळेच्या नाही.</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h4 className="font-bold text-blue-900 mb-2">7. काम सोडून जाणे (Leaving Work)</h4>
              <p className="text-sm">जर A ने काम सुरू केले आणि 'd' दिवसांनंतर सोडून दिला, तर उरलेले काम B ला करण्यासाठी लागणारा वेळ: <span className="font-semibold">[(y) × (1 - d/x)]</span> दिवस.</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h4 className="font-bold text-blue-900 mb-2">8. एकाआड एक दिवस (Alternate Days)</h4>
              <p className="text-sm">A आणि B एकाआड एक दिवस काम करत असतील, तर 2 दिवसांचे काम = (1/x + 1/y). यावरून एकूण चक्र (Cycles) काढा.</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h4 className="font-bold text-blue-900 mb-2">9. AND / OR प्रकार (Men & Women)</h4>
              <p className="text-sm">जर 'a' पुरुष किंवा 'b' स्त्रिया एक काम 'd' दिवसांत करत असतील, तर 'm' पुरुष आणि 'n' स्त्रिया ते काम: <span className="font-semibold">d / (m/a + n/b)</span> दिवसांत करतील.</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h4 className="font-bold text-blue-900 mb-2">10. LCM पद्धत (Best Trick)</h4>
              <p className="text-sm">दिलेल्या दिवसांचा लसावी (LCM) काढून त्याला 'एकूण काम' (Total Work) माना. मग प्रत्येकाची एका दिवसाची कार्यक्षमता (Efficiency) काढा. ही पद्धत सर्वात जलद आहे.</p>
            </div>

          </div>
        </div>

        {/* Practice Questions Section */}
        <div className="mt-10">
          <h3 className="text-xl font-bold text-emerald-800 mb-4">सराव प्रश्न (Practice Questions)</h3>
          <p className="text-sm text-slate-500 mb-6">टीप: अधिक माहितीसाठी आणि सरावासाठी खालील प्रातिनिधिक प्रश्न सोडवा. (LCM पद्धत वापरण्याचा प्रयत्न करा)</p>
          
          <div className="space-y-6">
            
            {/* Q1 */}
            <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
              <p className="font-semibold text-slate-800 mb-3">प्रश्न 1: A एक काम 10 दिवसांत करतो आणि B तेच काम 15 दिवसांत करतो. दोघे मिळून ते काम किती दिवसांत पूर्ण करतील?</p>
              <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
                <div className="p-2 bg-slate-50 rounded">A) 5 दिवस</div>
                <div className="p-2 bg-slate-50 rounded">B) 6 दिवस</div>
                <div className="p-2 bg-slate-50 rounded">C) 8 दिवस</div>
                <div className="p-2 bg-slate-50 rounded">D) 9 दिवस</div>
              </div>
              <details className="text-sm">
                <summary className="cursor-pointer text-blue-600 font-medium">उत्तर आणि स्पष्टीकरण पहा</summary>
                <div className="mt-2 p-3 bg-emerald-50 text-emerald-900 rounded border border-emerald-100">
                  <p><strong>उत्तर: B) 6 दिवस</strong></p>
                  <p>स्पष्टीकरण (LCM Method): 10 आणि 15 चा लसावी = 30 (एकूण काम).<br/>
                  A ची क्षमता = 30/10 = 3 युनिट/दिवस.<br/>
                  B ची क्षमता = 30/15 = 2 युनिट/दिवस.<br/>
                  दोघांची मिळून क्षमता = 3 + 2 = 5 युनिट/दिवस.<br/>
                  लागणारा वेळ = एकूण काम / क्षमता = 30 / 5 = 6 दिवस.</p>
                </div>
              </details>
            </div>

            {/* Q2 */}
            <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
              <p className="font-semibold text-slate-800 mb-3">प्रश्न 2: A आणि B मिळून एक काम 12 दिवसांत करतात. A एकटा ते काम 20 दिवसांत करतो. तर B एकटा ते काम किती दिवसांत करेल?</p>
              <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
                <div className="p-2 bg-slate-50 rounded">A) 25 दिवस</div>
                <div className="p-2 bg-slate-50 rounded">B) 30 दिवस</div>
                <div className="p-2 bg-slate-50 rounded">C) 24 दिवस</div>
                <div className="p-2 bg-slate-50 rounded">D) 15 दिवस</div>
              </div>
              <details className="text-sm">
                <summary className="cursor-pointer text-blue-600 font-medium">उत्तर आणि स्पष्टीकरण पहा</summary>
                <div className="mt-2 p-3 bg-emerald-50 text-emerald-900 rounded border border-emerald-100">
                  <p><strong>उत्तर: B) 30 दिवस</strong></p>
                  <p>स्पष्टीकरण: 12 आणि 20 चा लसावी = 60.<br/>
                  (A+B) ची क्षमता = 60/12 = 5.<br/>
                  A ची क्षमता = 60/20 = 3.<br/>
                  म्हणून, B ची क्षमता = 5 - 3 = 2.<br/>
                  B ला लागणारा वेळ = 60 / 2 = 30 दिवस.</p>
                </div>
              </details>
            </div>

            {/* Q3 */}
            <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
              <p className="font-semibold text-slate-800 mb-3">प्रश्न 3: 15 माणसे एक काम 20 दिवसांत करतात, तर तेच काम 25 माणसे किती दिवसांत करतील?</p>
              <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
                <div className="p-2 bg-slate-50 rounded">A) 10 दिवस</div>
                <div className="p-2 bg-slate-50 rounded">B) 12 दिवस</div>
                <div className="p-2 bg-slate-50 rounded">C) 15 दिवस</div>
                <div className="p-2 bg-slate-50 rounded">D) 18 दिवस</div>
              </div>
              <details className="text-sm">
                <summary className="cursor-pointer text-blue-600 font-medium">उत्तर आणि स्पष्टीकरण पहा</summary>
                <div className="mt-2 p-3 bg-emerald-50 text-emerald-900 rounded border border-emerald-100">
                  <p><strong>उत्तर: B) 12 दिवस</strong></p>
                  <p>स्पष्टीकरण (MDH Rule): M₁ × D₁ = M₂ × D₂<br/>
                  15 × 20 = 25 × D₂<br/>
                  300 = 25 × D₂<br/>
                  D₂ = 300 / 25 = 12 दिवस.</p>
                </div>
              </details>
            </div>

            {/* Q4 */}
            <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
              <p className="font-semibold text-slate-800 mb-3">प्रश्न 4: A ची कार्यक्षमता B च्या दुप्पट आहे. दोघे मिळून एक काम 14 दिवसांत करतात. तर A एकटा ते काम किती दिवसांत करेल?</p>
              <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
                <div className="p-2 bg-slate-50 rounded">A) 21 दिवस</div>
                <div className="p-2 bg-slate-50 rounded">B) 28 दिवस</div>
                <div className="p-2 bg-slate-50 rounded">C) 42 दिवस</div>
                <div className="p-2 bg-slate-50 rounded">D) 18 दिवस</div>
              </div>
              <details className="text-sm">
                <summary className="cursor-pointer text-blue-600 font-medium">उत्तर आणि स्पष्टीकरण पहा</summary>
                <div className="mt-2 p-3 bg-emerald-50 text-emerald-900 rounded border border-emerald-100">
                  <p><strong>उत्तर: A) 21 दिवस</strong></p>
                  <p>स्पष्टीकरण: क्षमता गुणोत्तर A:B = 2:1.<br/>
                  दोघांची एकूण क्षमता = 2 + 1 = 3.<br/>
                  एकूण काम = एकूण क्षमता × दिवस = 3 × 14 = 42 युनिट्स.<br/>
                  A ला लागणारा वेळ = 42 / 2 (A ची क्षमता) = 21 दिवस.</p>
                </div>
              </details>
            </div>

            {/* Q5 */}
            <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
              <p className="font-semibold text-slate-800 mb-3">प्रश्न 5: A आणि B एक काम अनुक्रमे 20 आणि 30 दिवसांत करतात. त्यांनी एकत्र काम सुरू केले, पण 8 दिवसांनंतर A ने काम सोडले. उरलेले काम B किती दिवसांत पूर्ण करेल?</p>
              <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
                <div className="p-2 bg-slate-50 rounded">A) 5 दिवस</div>
                <div className="p-2 bg-slate-50 rounded">B) 10 दिवस</div>
                <div className="p-2 bg-slate-50 rounded">C) 12 दिवस</div>
                <div className="p-2 bg-slate-50 rounded">D) 15 दिवस</div>
              </div>
              <details className="text-sm">
                <summary className="cursor-pointer text-blue-600 font-medium">उत्तर आणि स्पष्टीकरण पहा</summary>
                <div className="mt-2 p-3 bg-emerald-50 text-emerald-900 rounded border border-emerald-100">
                  <p><strong>उत्तर: B) 10 दिवस</strong></p>
                  <p>स्पष्टीकरण: लसावी (20, 30) = 60 (एकूण काम).<br/>
                  A ची क्षमता = 3, B ची क्षमता = 2.<br/>
                  (A+B) चे 8 दिवसांचे काम = (3+2) × 8 = 5 × 8 = 40 युनिट्स.<br/>
                  उरलेले काम = 60 - 40 = 20 युनिट्स.<br/>
                  हे काम B करेल = 20 / 2 = 10 दिवस.</p>
                </div>
              </details>
            </div>

            {/* Q6 */}
            <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
              <p className="font-semibold text-slate-800 mb-3">प्रश्न 6: 3 पुरुष किंवा 4 स्त्रिया एक काम 43 दिवसांत करतात. तर 7 पुरुष आणि 5 स्त्रिया मिळून ते काम किती दिवसांत करतील?</p>
              <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
                <div className="p-2 bg-slate-50 rounded">A) 12 दिवस</div>
                <div className="p-2 bg-slate-50 rounded">B) 15 दिवस</div>
                <div className="p-2 bg-slate-50 rounded">C) 18 दिवस</div>
                <div className="p-2 bg-slate-50 rounded">D) 21 दिवस</div>
              </div>
              <details className="text-sm">
                <summary className="cursor-pointer text-blue-600 font-medium">उत्तर आणि स्पष्टीकरण पहा</summary>
                <div className="mt-2 p-3 bg-emerald-50 text-emerald-900 rounded border border-emerald-100">
                  <p><strong>उत्तर: A) 12 दिवस</strong></p>
                  <p>स्पष्टीकरण (Trick): दिवस / (नवीन पुरुष/जुने पुरुष + नवीन स्त्रिया/जुन्या स्त्रिया)<br/>
                  = 43 / (7/3 + 5/4)<br/>
                  = 43 / ((28 + 15) / 12)<br/>
                  = 43 / (43 / 12)<br/>
                  = 43 × 12 / 43 = 12 दिवस.</p>
                </div>
              </details>
            </div>

            {/* Q7 */}
            <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
              <p className="font-semibold text-slate-800 mb-3">प्रश्न 7: A, B आणि C एक काम अनुक्रमे 24, 6 आणि 12 दिवसांत पूर्ण करू शकतात. तिघे मिळून ते काम किती दिवसांत करतील?</p>
              <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
                <div className="p-2 bg-slate-50 rounded">A) 3 3/7 दिवस</div>
                <div className="p-2 bg-slate-50 rounded">B) 4 1/7 दिवस</div>
                <div className="p-2 bg-slate-50 rounded">C) 5 दिवस</div>
                <div className="p-2 bg-slate-50 rounded">D) 6 दिवस</div>
              </div>
              <details className="text-sm">
                <summary className="cursor-pointer text-blue-600 font-medium">उत्तर आणि स्पष्टीकरण पहा</summary>
                <div className="mt-2 p-3 bg-emerald-50 text-emerald-900 rounded border border-emerald-100">
                  <p><strong>उत्तर: A) 3 3/7 दिवस</strong></p>
                  <p>स्पष्टीकरण: लसावी (24, 6, 12) = 24.<br/>
                  A ची क्षमता = 1, B ची क्षमता = 4, C ची क्षमता = 2.<br/>
                  एकूण क्षमता = 1 + 4 + 2 = 7.<br/>
                  लागणारा वेळ = 24 / 7 = 3 पूर्णांक 3/7 दिवस.</p>
                </div>
              </details>
            </div>

            {/* Q8 */}
            <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
              <p className="font-semibold text-slate-800 mb-3">प्रश्न 8: A आणि B एका कामासाठी 4500 रुपये घेतात. A एकटा ते काम 8 दिवसांत आणि B एकटा 12 दिवसांत करतो. C च्या मदतीने त्यांनी ते काम 4 दिवसांत पूर्ण केले. तर C चा वाटा किती?</p>
              <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
                <div className="p-2 bg-slate-50 rounded">A) 750 रु.</div>
                <div className="p-2 bg-slate-50 rounded">B) 1000 रु.</div>
                <div className="p-2 bg-slate-50 rounded">C) 1500 रु.</div>
                <div className="p-2 bg-slate-50 rounded">D) 2250 रु.</div>
              </div>
              <details className="text-sm">
                <summary className="cursor-pointer text-blue-600 font-medium">उत्तर आणि स्पष्टीकरण पहा</summary>
                <div className="mt-2 p-3 bg-emerald-50 text-emerald-900 rounded border border-emerald-100">
                  <p><strong>उत्तर: A) 750 रु.</strong></p>
                  <p>स्पष्टीकरण: लसावी (8, 12, 4) = 24.<br/>
                  A ची क्षमता = 3, B ची क्षमता = 2, (A+B+C) ची क्षमता = 6.<br/>
                  C ची क्षमता = 6 - (3+2) = 1.<br/>
                  क्षमतेचे गुणोत्तर A:B:C = 3:2:1. एकूण भाग = 6.<br/>
                  C चा वाटा = (1/6) × 4500 = 750 रुपये.</p>
                </div>
              </details>
            </div>

          </div>
          
          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-800 text-sm">
            <p><strong>टीप:</strong> AI च्या मेमरी लिमिट्समुळे (Token Limit) एकाच वेळी 100 प्रश्न आणि 50 नियम जनरेट करणे शक्य नाही. त्यामुळे परीक्षेच्या दृष्टीने सर्वात महत्त्वाचे 10 प्रगत नियम आणि 8 उच्च दर्जाचे (High-level) सराव प्रश्न स्पष्टीकरणासह दिले आहेत. या पॅटर्नचा सराव केल्यास Time & Work चा कोणताही प्रश्न सुटेल!</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);
