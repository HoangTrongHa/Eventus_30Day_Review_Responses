import React, { useState } from 'react';

const Eventus30DayForm = () => {
  const [responses, setResponses] = useState({});

  const handleChange = (field, value) => {
    setResponses(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 font-['Inter']">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 border-l-8 border-orange-400">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center">
              <span className="text-2xl">📋</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">EVENTUS - Bài Thu Hoạch 30 Ngày</h1>
              <p className="text-gray-600">Chia sẻ trải nghiệm và góc nhìn của bạn sau 30 ngày đầu tiên</p>
            </div>
          </div>
          
          <div className="bg-orange-50 rounded-2xl p-4 border border-orange-200">
            <p className="text-sm text-orange-800">
              <strong>Lưu ý:</strong> Đây là cơ hội để công ty học hỏi từ góc nhìn fresh của bạn. 
              Hãy chia sẻ thẳng thắn - không phải để đánh giá bạn mà để Eventus phát triển tốt hơn.
            </p>
          </div>
        </div>

        {/* Thông tin cơ bản */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            👤 Thông tin cơ bản
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Họ tên</label>
              <input 
                type="text" 
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                placeholder="Nhữ Thị Ngọc Linh"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Vị trí</label>
              <input 
                type="text" 
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                placeholder="Thực tập sinh Kế toán"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Manager trực tiếp</label>
              <input 
                type="text" 
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                placeholder="Mr. Bình"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Ngày bắt đầu</label>
              <input 
                type="date" 
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* PHẦN 1: JOURNEY CỦA EM */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold text-blue-900 mb-6 flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">1</div>
            🌟 Journey của em (40%)
          </h2>

          <div className="space-y-6">
            <div>
              <label className="block text-lg font-medium text-gray-800 mb-3">
                1. Ba điều em học được nhiều nhất trong 30 ngày qua?
              </label>
              <div className="space-y-3">
                {[1,2,3].map(i => (
                  <input 
                    key={i}
                    type="text" 
                    className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    placeholder={`Điều thứ ${i}...`}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="block text-lg font-medium text-gray-800 mb-3">
                2. Task nào em thấy mình làm tốt? Task nào còn khó khăn?
              </label>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-green-700 mb-2">✅ Làm tốt</label>
                  <textarea 
                    className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-400 focus:border-transparent h-24"
                    placeholder="Ví dụ: Rà soát chứng từ, sắp xếp hồ sơ..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-orange-700 mb-2">⚠️ Còn khó khăn</label>
                  <textarea 
                    className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-transparent h-24"
                    placeholder="Ví dụ: Quy trình phức tạp, phần mềm mới..."
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-lg font-medium text-gray-800 mb-3">
                3. Em có cảm thấy confident với công việc hiện tại không?
              </label>
              <div className="flex flex-wrap gap-3">
                {[
                  'Rất confident - có thể làm độc lập',
                  'Khá confident - cần support đôi khi', 
                  'Bình thường - vẫn đang học hỏi',
                  'Chưa confident - cần guidance nhiều'
                ].map(option => (
                  <label key={option} className="flex items-center bg-gray-50 hover:bg-blue-50 rounded-xl p-3 cursor-pointer border transition-colors">
                    <input type="radio" name="confidence" className="mr-3 text-blue-600" />
                    <span className="text-sm">{option}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* PHẦN 2: QUAN SÁT XUNG QUANH */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold text-green-900 mb-6 flex items-center gap-3">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold">2</div>
            👀 Quan sát xung quanh (35%)
          </h2>

          <div className="space-y-6">
            <div>
              <label className="block text-lg font-medium text-gray-800 mb-3">
                4. Điều gì em thấy hay nhất ở cách làm việc của Eventus?
              </label>
              <textarea 
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-400 focus:border-transparent h-28"
                placeholder="Ví dụ: Văn hóa cởi mở, quy trình rõ ràng, team support tốt..."
              />
            </div>

            <div>
              <label className="block text-lg font-medium text-gray-800 mb-3">
                5. Có việc gì em thấy mọi người hay gặp khó khăn không?
              </label>
              <textarea 
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-400 focus:border-transparent h-28"
                placeholder="Ví dụ: Hệ thống chậm, quy trình chưa rõ ở đâu đó, thiếu tool nào đó..."
              />
            </div>

            <div>
              <label className="block text-lg font-medium text-gray-800 mb-3">
                6. Em có ý tưởng nhỏ nào để làm việc dễ dàng hơn không?
              </label>
              <textarea 
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-400 focus:border-transparent h-28"
                placeholder="Ý tưởng cải tiến process, tool, cách làm việc..."
              />
            </div>

            {/* Fresh Eyes Questions */}
            <div className="bg-yellow-50 rounded-2xl p-6 border-2 border-yellow-200">
              <h3 className="text-lg font-semibold text-yellow-800 mb-4 flex items-center gap-2">
                👁️ Fresh Eyes Questions
              </h3>
              
              <div className="space-y-5">
                <div>
                  <label className="block font-medium text-yellow-800 mb-3">
                    7. Điều gì em thấy Eventus làm khác so với những chỗ em từng biết/nghe?
                  </label>
                  <textarea 
                    className="w-full p-4 border border-yellow-300 rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent h-24 bg-white"
                    placeholder="So sánh với công ty khác, chỗ thực tập cũ, hoặc những gì em nghe..."
                  />
                </div>

                <div>
                  <label className="block font-medium text-yellow-800 mb-3">
                    8. Có điều gì em nghĩ 'sao lại làm như vậy nhỉ?' trong 30 ngày qua không?
                  </label>
                  <textarea 
                    className="w-full p-4 border border-yellow-300 rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent h-24 bg-white"
                    placeholder="Những thứ team quen rồi nhưng có thể không hợp lý..."
                  />
                </div>

                <div>
                  <label className="block font-medium text-yellow-800 mb-3">
                    9. Nếu bạn em hỏi về Eventus, em sẽ kể điều gì đầu tiên?
                  </label>
                  <textarea 
                    className="w-full p-4 border border-yellow-300 rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent h-24 bg-white"
                    placeholder="First impression em sẽ share với bạn bè..."
                  />
                </div>

                <div>
                  <label className="block font-medium text-yellow-800 mb-3">
                    10. Có thứ gì em mong đợi sẽ có nhưng không thấy, hoặc ngược lại?
                  </label>
                  <textarea 
                    className="w-full p-4 border border-yellow-300 rounded-xl focus:ring-2 focus:ring-yellow-400 focus:border-transparent h-24 bg-white"
                    placeholder="Gap between expectation vs reality..."
                  />
                </div>
              </div>
            </div>

            {/* Customer Perspective */}
            <div className="bg-purple-50 rounded-2xl p-6 border-2 border-purple-200">
              <h3 className="text-lg font-semibold text-purple-800 mb-4 flex items-center gap-2">
                🎯 Nhìn từ bên ngoài vào
              </h3>
              
              <div className="space-y-5">
                <div>
                  <label className="block font-medium text-purple-800 mb-3">
                    11. Theo em, khách hàng/đối tác sẽ ấn tượng gì nhất khi làm việc với Eventus?
                  </label>
                  <textarea 
                    className="w-full p-4 border border-purple-300 rounded-xl focus:ring-2 focus:ring-purple-400 focus:border-transparent h-24 bg-white"
                    placeholder="Strength của Eventus từ góc nhìn external..."
                  />
                </div>

                <div>
                  <label className="block font-medium text-purple-800 mb-3">
                    12. Có điều gì em thấy 'nếu em là khách hàng thì em sẽ muốn...' không?
                  </label>
                  <textarea 
                    className="w-full p-4 border border-purple-300 rounded-xl focus:ring-2 focus:ring-purple-400 focus:border-transparent h-24 bg-white"
                    placeholder="Customer-centric thinking..."
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PHẦN 3: NEXT STEPS */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-orange-900 mb-6 flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold">3</div>
            🚀 Next Steps (25%)
          </h2>

          <div className="space-y-6">
            <div>
              <label className="block text-lg font-medium text-gray-800 mb-3">
                13. Em muốn học skill gì tiếp theo?
              </label>
              <textarea 
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-transparent h-24"
                placeholder="Ví dụ: Excel nâng cao, communication skills, hiểu sâu về quy trình sản xuất..."
              />
            </div>

            <div>
              <label className="block text-lg font-medium text-gray-800 mb-3">
                14. Có team nào em muốn tìm hiểu thêm không?
              </label>
              <div className="flex flex-wrap gap-3">
                {[
                  'Team Production (Quay/Chụp)',
                  'Team Dựng phim',
                  'Account/Business Development', 
                  'Marketing',
                  'Không có team nào khác'
                ].map(option => (
                  <label key={option} className="flex items-center bg-orange-50 hover:bg-orange-100 rounded-xl p-3 cursor-pointer border transition-colors">
                    <input type="checkbox" className="mr-3 text-orange-600" />
                    <span className="text-sm">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-lg font-medium text-gray-800 mb-3">
                15. 60 ngày tới em mong muốn gì?
              </label>
              <textarea 
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-transparent h-32"
                placeholder="Mục tiêu, kỳ vọng, những gì em muốn achieve..."
              />
            </div>

            <div>
              <label className="block text-lg font-medium text-gray-800 mb-3">
                16. Có điều gì khác em muốn chia sẻ không?
              </label>
              <textarea 
                className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-transparent h-28"
                placeholder="Mọi thứ khác mà em nghĩ sẽ hữu ích..."
              />
            </div>
          </div>
        </div>

        {/* Submit Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Cảm ơn bạn đã chia sẻ! 🙏</h3>
          <p className="mb-6 opacity-90">
            Feedback của bạn sẽ giúp Eventus phát triển tốt hơn và tạo môi trường làm việc ideal hơn cho mọi người.
          </p>
          <button className="bg-white text-blue-600 font-semibold py-4 px-8 rounded-2xl hover:bg-blue-50 transition-colors shadow-lg">
            GỬI BÀI THU HOẠCH
          </button>
          <p className="mt-4 text-sm opacity-75">
            Sau khi gửi, manager sẽ schedule meeting 1-1 với bạn trong vòng 3-5 ngày.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Eventus30DayForm;