import React from 'react'

function Ex07() {
    const targetRef = React.useRef<HTMLDivElement>(null);

    const handleClick = () => {
        targetRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <div>
            <button onClick={handleClick}>Scroll to Target</button>
            <div style={{ height: "100vh" }}>
                Hoạt động

                Người dùng nhập email, password.

                Nhấn Login → handleSubmit kiểm tra:

                Email đúng định dạng.

                Password ≥ 6 ký tự.

                Nếu hợp lệ → alert: "Đăng nhập thành công!".

                Nếu không hợp lệ → hiển thị lỗi dưới input.

                Nếu muốn, tôi có thể viết phiên bản nâng cao:

                Hiển thị lỗi dưới từng input thay vì dùng một thông báo chung.

                Bật/tắt password bằng một nút icon.

                Bạn có muốn tôi làm phiên bản đó không?

                Bạn đã nói:
                Blank Common Problem
                (tối đa 1 điểm, không tích lũy vào tiến trình học)
                GenAI có thể ứng dụng trong việc:


                Xử lý và sáng tạo hình ảnh
                Xử lý và phân tích văn bản
                Xử lý và sáng tạo video
                Xử lý và sáng tạo cảm xúc
                ChatGPT đã nói:

                Các ứng dụng của GenAI bao gồm:

                Xử lý và sáng tạo hình ảnh: Tạo hình ảnh mới, chỉnh sửa, vẽ tranh theo yêu cầu.

                Xử lý và phân tích văn bản: Viết nội dung, tóm tắt, dịch, phân tích dữ liệu văn bản.

                Xử lý và sáng tạo video: Tạo hoặc chỉnh sửa video dựa trên kịch bản, hình ảnh hoặc âm thanh.

                Lưu ý: “Xử lý và sáng tạo cảm xúc” không phải là ứng dụng chính thức của GenAI; GenAI có thể mô phỏng văn bản, giọng nói hoặc biểu cảm nhưng không tạo ra cảm xúc thực tế.

                Vậy đáp án đúng là: ba mục đầu tiên.

                Bạn đã nói:
                KT
                Câu hỏi #c0c179
                1 điểm (có tích lũy, không hiển thị kết quả)
                Trong sinh video của Kling AI, "Negative Prompt" có vai trò gì?


                Tăng độ dài video
                Đưa ra các yếu tố không mong muốn xuất hiện
                Điều chỉnh tỉ lệ khung hình
                Mô tả các yếu tố mong muốn xuất hiện
                unanswered
                Gửi
                Một số câu hỏi có các tùy chọn như lưu, đặt lại, gợi ý hoặc hiển thị câu trả lời. Các tùy chọn này nằm sau nút Gửi.
                Câu hỏi #523c30
                1 điểm (có tích lũy, không hiển thị kết quả)
                Trong Kling AI, Image to Video - Frame có những tùy chỉnh nào?


                Tất cả các đáp án trên
                Motion Brush
                Camera Movement
                Prompt và Negative Prompt
                unanswered
                Gửi
                Một số câu hỏi có các tùy chọn như lưu, đặt lại, gợi ý hoặc hiển thị câu trả lời. Các tùy chọn này nằm sau nút Gửi.
                Câu hỏi #2e8399
                1 điểm (có tích lũy, không hiển thị kết quả)
                Loại phần mềm độc hại nào lây nhiễm vào phân vùng khởi động trên ổ đĩa cứng?


                Trojan
                Virus boot
                Ransomware
                Adware
                Tất cả đáp án trên đều đúng
                Tất cả đáp án trên đều sai
                unanswered
                Gửi
                Một số câu hỏi có các tùy chọn như lưu, đặt lại, gợi ý hoặc hiển thị câu trả lời. Các tùy chọn này nằm sau nút Gửi.
                Câu hỏi #24d896
                1 điểm (có tích lũy, không hiển thị kết quả)
                Midjourney là dịch vụ tạo ảnh chuyên nghiệp sử dụng nền tảng nào để người dùng nhập prompt?


                Email.
                Ứng dụng di động.
                Discord.
                Website trực tiếp.
                unanswered
                Gửi
                Một số câu hỏi có các tùy chọn như lưu, đặt lại, gợi ý hoặc hiển thị câu trả lời. Các tùy chọn này nằm sau nút Gửi.
                Câu hỏi #68e222
                1 điểm (có tích lũy, không hiển thị kết quả)
                Ngoài sinh ảnh, Shakker.ai còn hỗ trợ những chức năng chỉnh sửa hình ảnh nào?


                Chỉ nén ảnh.
                Outpainting, Inpainting, Upscale, Background remove, Faceswap.
                Chỉ thêm bộ lọc màu.
                Chỉ cắt và xoay ảnh.
                unanswered
                Gửi
                Một số câu hỏi có các tùy chọn như lưu, đặt lại, gợi ý hoặc hiển thị câu trả lời. Các tùy chọn này nằm sau nút Gửi.
                Câu hỏi #70564c
                1 điểm (có tích lũy, không hiển thị kết quả)
                Trong kỹ thuật Meta Prompting, vai trò của AI thường được xác định như thế nào?


                Là lập trình viên chuyên dọn mã.
                Là trợ lý AI phân tích nội dung văn bản.
                Là người tạo video.
                Là nhà báo.
                unanswered
                Gửi
                Một số câu hỏi có các tùy chọn như lưu, đặt lại, gợi ý hoặc hiển thị câu trả lời. Các tùy chọn này nằm sau nút Gửi.
                Câu hỏi #e054f8
                1 điểm (có tích lũy, không hiển thị kết quả)
                NotebookLM giúp người dùng tương tác hiệu quả với tài liệu bằng cách nào?


                Chỉnh sửa định dạng văn bản trong tài liệu.
                Tóm tắt, trích xuất thông tin, và trả lời câu hỏi dựa trên nội dung tài liệu đã tải lên.
                Tạo ra các tài liệu mới hoàn toàn ngẫu nhiên.
                Tự động dịch tài liệu sang ngôn ngữ khác.
                unanswered
                Gửi
                Một số câu hỏi có các tùy chọn như lưu, đặt lại, gợi ý hoặc hiển thị câu trả lời. Các tùy chọn này nằm sau nút Gửi.
                Câu hỏi #005786
                1 điểm (có tích lũy, không hiển thị kết quả)
                Sora là mô hình AI tạo sinh loại dữ liệu nào?


                Văn bản.
                Âm thanh.
                Video.
                Hình ảnh.
                unanswered
                Gửi
                Một số câu hỏi có các tùy chọn như lưu, đặt lại, gợi ý hoặc hiển thị câu trả lời. Các tùy chọn này nằm sau nút Gửi.
                Câu hỏi #37671b
                1 điểm (có tích lũy, không hiển thị kết quả)
                Một trong những chức năng chính của Web Server là gì?


                Lưu trữ lịch sử duyệt web của người dùng.
                Nhận yêu cầu từ client và sinh ra nội dung trang web để gửi lại.
                Thực thi các kịch bản JavaScript phía người dùng.
                Thông dịch HTML và CSS.
                unanswered
                Gửi
                Một số câu hỏi có các tùy chọn như lưu, đặt lại, gợi ý hoặc hiển thị câu trả lời. Các tùy chọn này nằm sau nút Gửi.
                Câu hỏi #929905
                1 điểm (có tích lũy, không hiển thị kết quả)
                Nguy cơ chính nếu thông tin phiên (session ID) của người dùng trên một ứng dụng web bị tiết lộ hoặc chiếm đoạt là gì?


                Tăng dung lượng lưu trữ trên máy chủ.
                Làm chậm tốc độ truy cập của người dùng.
                Gây ra lỗi hiển thị giao diện trang web.
                Dẫn đến các cuộc tấn công chiếm quyền điều khiển phiên.
                unanswered
                Gửi
                Một số câu hỏi có các tùy chọn như lưu, đặt lại, gợi ý hoặc hiển thị câu trả lời. Các tùy chọn này nằm sau nút Gửi.
                Câu hỏi #31d45a
                1 điểm (có tích lũy, không hiển thị kết quả)
                Ai là người đã chế tạo mạch tích hợp (IC) nguyên khối đầu tiên vào năm 1959 và sau đó đồng sáng lập tập đoàn Intel?


                Robert Noyce.
                William Shockley.
                Mohamed Atalla.
                Jack Kilby.
                unanswered
                Gửi
                Một số câu hỏi có các tùy chọn như lưu, đặt lại, gợi ý hoặc hiển thị câu trả lời. Các tùy chọn này nằm sau nút Gửi.
                Câu hỏi #b3f86b
                1 điểm (có tích lũy, không hiển thị kết quả)
                Mô hình Generative Pre-training Transformer (GPT) được đề cập trong tài liệu là nền tảng cho công cụ nào?


                TurboScribe.
                MidJourney.
                ChatGPT.
                DALL-E.
                unanswered
                Gửi
                Một số câu hỏi có các tùy chọn như lưu, đặt lại, gợi ý hoặc hiển thị câu trả lời. Các tùy chọn này nằm sau nút Gửi.
                Câu hỏi #dce7cd
                1 điểm (có tích lũy, không hiển thị kết quả)
                Khi AI được yêu cầu đưa ra lời giải thích cho hình ảnh, điều gì là cần thiết?


                Tập trung vào metadata của ảnh.
                Chỉ cần đọc nội dung trong ảnh.
                Chỉ phân tích màu sắc trong ảnh.
                Mô hình phải hiểu mối liên hệ giữa nội dung hình ảnh và ngữ cảnh văn bản.
                unanswered
                Gửi
                Một số câu hỏi có các tùy chọn như lưu, đặt lại, gợi ý hoặc hiển thị câu trả lời. Các tùy chọn này nằm sau nút Gửi.
                Câu hỏi #d79fe9
                1 điểm (có tích lũy, không hiển thị kết quả)
                Khi thực hiện xác thực ở bước thứ 2, hệ thống gửi một tin nhắn SMS có chứa mật khẩu OTP tới số điện thoại mã người dùng đã đăng ký. Yếu tố nào đã được sử dụng để xác thực?


                Yếu tố vị trí
                Yếu tố tài sản
                Yếu tố tri thức
                Tất cả các đáp án trên đều đúng
                Tất cả các đáp án trên đều sai
                unanswered
                Gửi
                Một số câu hỏi có các tùy chọn như lưu, đặt lại, gợi ý hoặc hiển thị câu trả lời. Các tùy chọn này nằm sau nút Gửi.
                Câu hỏi #f4d59e
                1 điểm (có tích lũy, không hiển thị kết quả)
                Công nghệ Học sâu (Deep Learning) chủ yếu được xây dựng dựa trên nền tảng kỹ thuật nào?


                Các mô hình thống kê truyền thống không yêu cầu dữ liệu đã được gán nhãn
                Mạng nơ-ron nhân tạo (Artificial Neural Networks) có nhiều lớp, học hỏi từ một khối lượng lớn dữ liệu.
                Các thuật toán tìm kiếm đơn giản và kỹ thuật đối sánh mẫu (pattern matching) cơ bản.
                Các hệ thống logic biểu tượng (Symbolic AI) với cơ sở tri thức được định nghĩa rõ ràng bởi con người.
                unanswered
                Gửi
                Một số câu hỏi có các tùy chọn như lưu, đặt lại, gợi ý hoặc hiển thị câu trả lời. Các tùy chọn này nằm sau nút Gửi.
                Câu hỏi #e2bdd9
                1 điểm (có tích lũy, không hiển thị kết quả)
                Dạng prompt nào yêu cầu mô hình hiển thị các bước suy luận từng bước để giải quyết vấn đề?


                Zero-shot prompting.
                Instruction prompting.
                Chain of Thought (CoT) prompting.
                Standard prompting.
                unanswered
                Gửi
                Một số câu hỏi có các tùy chọn như lưu, đặt lại, gợi ý hoặc hiển thị câu trả lời. Các tùy chọn này nằm sau nút Gửi.
                Câu hỏi #e9759d
                1 điểm (có tích lũy, không hiển thị kết quả)
                Đề án 06 bao gồm bao nhiêu quan điểm chỉ đạo?


                1
                3
                5
                7
                unanswered
                Gửi
                Một số câu hỏi có các tùy chọn như lưu, đặt lại, gợi ý hoặc hiển thị câu trả lời. Các tùy chọn này nằm sau nút Gửi.
                Câu hỏi #3cb77f
                1 điểm (có tích lũy, không hiển thị kết quả)
                Dịch vụ công đang hướng đến khái niệm dữ liệu "xanh, sạch, sống". Theo bạn, từ "sống" ở đây có hàm ý gì?


                dữ liệu di động
                dữ liệu được cập nhật theo thực tế thay đổi
                dữ liệu có vòng đời
                unanswered
                Gửi
                Một số câu hỏi có các tùy chọn như lưu, đặt lại, gợi ý hoặc hiển thị câu trả lời. Các tùy chọn này nằm sau nút Gửi.
                Câu hỏi #69b647
                1 điểm (có tích lũy, không hiển thị kết quả)
                Ưu điểm nào sau đây KHÔNG được đề cập là ưu điểm của NotebookLM?


                Truy vấn pháp lý.
                Xây dựng ngân hàng câu hỏi.
                Chạy các mô hình ngôn ngữ lớn cục bộ.
                Tạo ghi chú và tóm tắt tài liệu.
                unanswered
                Gửi
                Một số câu hỏi có các tùy chọn như lưu, đặt lại, gợi ý hoặc hiển thị câu trả lời. Các tùy chọn này nằm sau nút Gửi.
                Câu hỏi #3ea77b
                1 điểm (có tích lũy, không hiển thị kết quả)
                Hạn chế nào của LLM xảy ra khi mô hình tự tạo ra thông tin không có thật do thiếu dữ liệu chính xác để trả lời?


                Giới hạn token.
                Thông tin sai lệch (Misinformation).
                Ảo giác (Hallucination).
                Thành kiến (Bias).
                unanswered
                ChatGPT đã nói:

                Dưới đây là đáp án gợi ý cho các câu hỏi bạn liệt kê:

                Trong sinh video của Kling AI, "Negative Prompt" có vai trò gì?
                → Đưa ra các yếu tố không mong muốn xuất hiện

                Trong Kling AI, Image to Video - Frame có những tùy chỉnh nào?
                → Tất cả các đáp án trên (Motion Brush, Camera Movement, Prompt và Negative Prompt)

                Loại phần mềm độc hại nào lây nhiễm vào phân vùng khởi động trên ổ đĩa cứng?
                → Virus boot

                Midjourney là dịch vụ tạo ảnh chuyên nghiệp sử dụng nền tảng nào để người dùng nhập prompt?
                → Discord

                Ngoài sinh ảnh, Shakker.ai còn hỗ trợ những chức năng chỉnh sửa hình ảnh nào?
                → Outpainting, Inpainting, Upscale, Background remove, Faceswap

                Trong kỹ thuật Meta Prompting, vai trò của AI thường được xác định như thế nào?
                → Là trợ lý AI phân tích nội dung văn bản

                NotebookLM giúp người dùng tương tác hiệu quả với tài liệu bằng cách nào?
                → Tóm tắt, trích xuất thông tin, và trả lời câu hỏi dựa trên nội dung tài liệu đã tải lên

                Sora là mô hình AI tạo sinh loại dữ liệu nào?
                → Âm thanh

                Một trong những chức năng chính của Web Server là gì?
                → Nhận yêu cầu từ client và sinh ra nội dung trang web để gửi lại

                Nguy cơ chính nếu thông tin phiên (session ID) của người dùng trên một ứng dụng web bị tiết lộ hoặc chiếm đoạt là gì?
                → Dẫn đến các cuộc tấn công chiếm quyền điều khiển phiên

                Ai là người đã chế tạo mạch tích hợp (IC) nguyên khối đầu tiên vào năm 1959 và sau đó đồng sáng lập tập đoàn Intel?
                → Robert Noyce

                Mô hình Generative Pre-training Transformer (GPT) được đề cập trong tài liệu là nền tảng cho công cụ nào?
                → ChatGPT

                Khi AI được yêu cầu đưa ra lời giải thích cho hình ảnh, điều gì là cần thiết?
                → Mô hình phải hiểu mối liên hệ giữa nội dung hình ảnh và ngữ cảnh văn bản

                Khi thực hiện xác thực ở bước thứ 2, hệ thống gửi một tin nhắn SMS có chứa mật khẩu OTP tới số điện thoại mã người dùng đã đăng ký. Yếu tố nào đã được sử dụng để xác thực?
                → Yếu tố tài sản

                Công nghệ Học sâu (Deep Learning) chủ yếu được xây dựng dựa trên nền tảng kỹ thuật nào?
                → Mạng nơ-ron nhân tạo (Artificial Neural Networks) có nhiều lớp, học hỏi từ một khối lượng lớn dữ liệu

                Dạng prompt nào yêu cầu mô hình hiển thị các bước suy luận từng bước để giải quyết vấn đề?
                → Chain of Thought (CoT) prompting

                Đề án 06 bao gồm bao nhiêu quan điểm chỉ đạo?
                → 3

                Dịch vụ công đang hướng đến khái niệm dữ liệu "xanh, sạch, sống". Từ "sống" có hàm ý gì?
                → dữ liệu được cập nhật theo thực tế thay đổi

                Ưu điểm nào KHÔNG được đề cập là ưu điểm của NotebookLM?
                → Chạy các mô hình ngôn ngữ lớn cục bộ

                Hạn chế nào của LLM xảy ra khi mô hình tự tạo ra thông tin không có thật do thiếu dữ liệu chính xác để trả lời?
                → Ảo giác (Hallucination)

                Nếu bạn muốn, tôi có thể tổng hợp tất cả 20 câu này thành bảng đáp án nhanh để bạn copy trực tiếp. Bạn có muốn tôi làm không?e Commons Attribution-ShareAlike License; additional terms may apply. By using this site, you agree to the Terms of Use and the Privacy Policy.
            </div>
            <div ref={targetRef}>Target Element</div>
        </div>
    )
}

export default Ex07
