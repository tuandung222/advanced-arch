import{_ as s,o as a,c as p,ag as l}from"./chunks/framework.D3Lf6bF1.js";const g=JSON.parse('{"title":"B19 — Tờ A4 số 1 (tệp in được)","description":"","frontmatter":{"series":1,"author":"sonet 5.5 extra","lesson":"B19","title":"B19 — Tờ A4 số 1 (tệp in được)","language":"vi","type":"lesson","status":"draft","duration_hours":0,"priority":"P1","prerequisites":["B03","B04","B05","B06","B07","B08","B09","B10","B11","B12","B13","B14","B15","B16","B17","B18"],"outcomes":["LO1","LO2","LO3","LO4","LO5","LO6","LO7"],"updated":"2026-12-14T00:00:00.000Z"},"headers":[],"relativePath":"b19-a4-to-1.md","filePath":"b19-a4-to-1.md"}'),i={name:"b19-a4-to-1.md"};function e(t,n,c,h,r,d){return a(),p("div",null,[...n[0]||(n[0]=[l(`<div class="a4-dl"><p><strong>Bản in đẹp:</strong> <a href="/advanced-system-architecture-vi/pdf/b19-a4-hai-to.pdf" download>tải PDF hai tờ A4</a> (4 trang, in hai mặt = 2 tờ; dàn ba cột, cùng nội dung với trang này). Trang này là bản chữ thuần để đọc nhanh và tìm kiếm.</p></div><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>A4 SỐ 1 | HIỆU NĂNG - ISA - MIPS - PIPELINE            (n = số lệnh ; k = số tầng pipeline)</span></span>
<span class="line"><span>KÝ HIỆU THỐNG NHẤT (các bài gốc dùng trùng chữ): SU = speedup TỔNG ; S = speedup của PHẦN cải tiến</span></span>
<span class="line"><span>  nset = số set ; W = số đường ; w = độ rộng issue ; nw = số lần ghi/block ; sh = số sharer</span></span>
<span class="line"><span>  bp = penalty nhánh ; pf = tỉ lệ page fault ; p = số lõi ; lv = số cấp bảng ; acc = truy cập/lệnh</span></span>
<span class="line"><span>  oc, ic, tg = bit offset, index, tag của CACHE ; ov = bit offset của TRANG ; Nb, Nv, Np = bit đ/c</span></span>
<span class="line"><span>  B = byte/line ; Bw = TỪ/block ; P = trang (byte) ; e = byte/PTE ; m = bit/cấp ; q = chia tầng</span></span>
<span class="line"><span>  h_tlb, h_ram = tỉ lệ hit TLB, RAM ; a = overhead đa lõi ; F_i = tỉ lệ lệnh loại i ; f = tần số</span></span>
<span class="line"><span>== HIỆU NĂNG ==</span></span>
<span class="line"><span>Perf = 1/ET ; n = ET_B/ET_A (A nhanh hơn B n lần) ; nhanh hơn x% = (n-1) x 100% ; giảm TG = 1-1/n</span></span>
<span class="line"><span>CPU time = IC x CPI x T_clk = IC x CPI / f ; T_clk(ns) = 1/f(GHz) = 1000/f(MHz) ; IPC = 1/CPI</span></span>
<span class="line"><span>CPI = Σ CPI_i x F_i  (F_i = tỉ lệ LỆNH, trên TỔNG lệnh) ; %time_i = CPI_i x F_i / CPI</span></span>
<span class="line"><span>Cùng ISA + chương trình + compiler: so f và CPI. KHÁC ISA: so THỜI GIAN, KHÔNG so MIPS.</span></span>
<span class="line"><span>MIPS = IC/(ET x 10^6) = f/(CPI x 10^6) ; MFLOPS = phép FP/(ET x 10^6) ; &quot;peak MIPS&quot; là gian lận</span></span>
<span class="line"><span>Benchmark chính xác giảm dần: real &gt; modified &gt; kernel &gt; toy &gt; synthetic ; GM &lt;= AM ; HM cho tốc độ</span></span>
<span class="line"><span>== AMDAHL (F, S theo THỜI GIAN GỐC ; phần 1-F giữ nguyên) ==</span></span>
<span class="line"><span>SU = 1/((1-F) + F/S) ; trần (S→∞) = 1/(1-F): F = .5→2 ; .8→5 ; .9→10 ; .95→20 ; SU ≥ trần: KHÔNG THỂ</span></span>
<span class="line"><span>S cần = F/(1/SU - (1-F)) ; F cần = (1-1/SU)/(1-1/S) ; F&#39; sau cải tiến: F/(1-F) = S x F&#39;/(1-F&#39;)</span></span>
<span class="line"><span>Nhiều cải tiến rời nhau: SU = 1/((1-ΣFi) + ΣFi/Si) ; KHÔNG nhân speedup riêng lẻ</span></span>
<span class="line"><span>  ví dụ: (.45, x5) và (.25, x3): SU = 2.113 (không phải 1.5625 x 1.2 = 1.875)</span></span>
<span class="line"><span>Từ bảng lệnh: F = CPI_i x F_i / CPI ; S = CPI_cũ_i / CPI_mới_i ; đổi T_clk: x T_cũ/T_mới</span></span>
<span class="line"><span>Đề ôn: (.6, x6) = 2.000 ; (.3, x12) = 1.379 ; cả hai = 4.444 (nhân x6 có lợi hơn chia x12)</span></span>
<span class="line"><span>  4e6 lệnh, 8 ms: 2.5 GHz → CPI 5 (FR) ; 3 GHz → CPI 6 → &quot;None&quot; (LMS) ; TÍNH LẠI, ĐỪNG NHỚ SỐ</span></span>
<span class="line"><span>  compiler mới 5e6 lệnh, CPI 2, cùng f: 4 ms → speedup 2</span></span>
<span class="line"><span>== ISA ==</span></span>
<span class="line"><span>Thuộc ISA: lệnh, thanh ghi, chế độ địa chỉ, kiểu dữ liệu, định dạng, endian ; KHÔNG: pipeline, cache</span></span>
<span class="line"><span>C = A + B: stack PUSH,PUSH,ADD,POP (4) | accum LOAD,ADD,STORE (3) | reg-reg 4 | mem-mem 1</span></span>
<span class="line"><span>  MIPS = reg-reg (chỉ lệnh load/store chạm bộ nhớ)</span></span>
<span class="line"><span>Chế độ địa chỉ (số truy cập nhớ): immediate 0 | register 0 | direct 1 | reg.indirect 1</span></span>
<span class="line"><span>  displacement 1 | indexed 1 | mem.indirect 2 | PC-relative 0 ; nhiều nhất: imm + displacement ≈ 75%</span></span>
<span class="line"><span>bit opcode = ceil(log2 #op) ; bit reg = ceil(log2 #reg) ; I-format: hằng = 32 - opcode - 2 x bit_reg</span></span>
<span class="line"><span>Chu trình lệnh: Fetch → Decode → Operand fetch → Execute → Write back (KHÁC IF ID EX MEM WB)</span></span>
<span class="line"><span>RISC thắng &lt;=&gt; IC_R/IC_C &lt; (CPI_C/CPI_R) x (T_C/T_R) ; CISC: ít lệnh, mã gọn, độ dài đổi, CPI cao</span></span>
<span class="line"><span>Endian: big = MSB ở địa chỉ THẤP (MIPS theo slide) ; little = LSB ở địa chỉ thấp (x86) ;</span></span>
<span class="line"><span>  thanh ghi không có endian</span></span>
<span class="line"><span>== MIPS ==</span></span>
<span class="line"><span>$0 zero|$1 at|$2-3 v0-1|$4-7 a0-3|$8-15 t0-7|$16-23 s0-7|$24-25 t8-9|$26-27 k0-1</span></span>
<span class="line"><span>$28 gp|$29 sp|$30 fp|$31 ra ; $t8,$t9 = $24,$25 (!) ; HI, LO cho mult/div</span></span>
<span class="line"><span>R: op6|rs5|rt5|rd5|shamt5|funct6 (op = 0) ; I: op6|rs5|rt5|imm16 ; J: op6|target26</span></span>
<span class="line"><span>op   : 02 j|03 jal|04 beq|05 bne|08 addi|09 addiu|0A slti|0B sltiu|0C andi|0D ori|0E xori|0F lui</span></span>
<span class="line"><span>       20 lb|21 lh|23 lw|24 lbu|25 lhu|28 sb|29 sh|2B sw|30 ll|38 sc</span></span>
<span class="line"><span>funct: 00 sll|02 srl|03 sra|08 jr|09 jalr|10 mfhi|12 mflo|18 mult|1A div|20 add|21 addu</span></span>
<span class="line"><span>       22 sub|23 subu|24 and|25 or|26 xor|27 nor|2A slt|2B sltu</span></span>
<span class="line"><span>add $t0,$s1,$s2 = 0x02324020 ; lw $t0,16($t1) = 0x8D280010 ; lw $t0,-4($sp) = 0x8FA8FFFC</span></span>
<span class="line"><span>jr $ra = 0x03E00008 ; beq $s0,$s1,256 = 0x12110100 ; bne $t0,$0,-5 = 0x1500FFFB (đếm từ PC+4)</span></span>
<span class="line"><span>hex I-format: 4 chữ số đầu = op,rs,rt ; 4 chữ số cuối = imm (FFFC = -4) ; lw op 0x23 ; sw op 0x2B</span></span>
<span class="line"><span>mở rộng IMM: addi addiu slti sltiu + offset MỌI load/store → DẤU ; andi ori xori → 0</span></span>
<span class="line"><span>  DỮ LIỆU nạp: lb lh → DẤU ; lbu lhu → 0 (offset của lbu/lhu VẪN mở rộng dấu)</span></span>
<span class="line"><span>hằng 32 bit: lui hi ; ori lo ; KHÔNG addi khi bit15(lo) = 1 (lui 0x1234 + addi 0xABCD = 0x1233ABCD)</span></span>
<span class="line"><span>beq/bne: đích = PC+4 + 4 x offset (word, 16 bit có dấu) ; xa nhất phía trước = PC + 131072</span></span>
<span class="line"><span>j: đích = (PC+4)[31:28] . target26 . 00 (4 bit cao của PC+4, KHÔNG phải PC) ; jal: $ra = PC+4</span></span>
<span class="line"><span>slt/slti: có dấu ; sltu/sltiu: không dấu (imm vẫn mở rộng dấu) ; kết quả 0/1</span></span>
<span class="line"><span>blt: slt $at,a,b ; bne $at,$0,L | bge: slt ; beq | bgt: slt $at,b,a ; bne | ble: slt $at,b,a ; beq</span></span>
<span class="line"><span>giả lệnh → lệnh thật: li 32 bit = 2 ; blt/bgt/ble/bge = 2 ; move = 1 ; đếm LỆNH THẬT trước CPI</span></span>
<span class="line"><span>mult → HI:LO ; div: LO thương, HI dư ; NOT A = nor rd,A,$0 ; sll = x 2^k ; sra điền bit dấu</span></span>
<span class="line"><span>mảng: A[i] = base + 4i (sll $t,i,2 ; add ; lw 0($t)) ; lw/sw địa chỉ chia hết 4 ; offset đếm BYTE</span></span>
<span class="line"><span>vào hàm: addi $sp,$sp,-N ; sw $ra,..($sp) | ra: lw $ra,..($sp) ; addi $sp,$sp,N ; jr $ra</span></span>
<span class="line"><span>hàm: $a0-3 đối số ; $v0-1 kết quả ; $t caller-saved ; $s,$sp,$ra callee-saved ; hàm không lá cất $ra</span></span>
<span class="line"><span>ll/sc: sc ghi 1 = thành công, 0 = thất bại ; atomic: try: ll ; sc ; beq t,$0,try</span></span>
<span class="line"><span>== PIPELINE 5 TẦNG: IF ID EX MEM WB ==</span></span>
<span class="line"><span>Đồng bộ: T = (k+n-1) x t ; t = max t_tầng + t_thanh_ghi ; k=5: n+4 chu kỳ ; speedup tối đa = k</span></span>
<span class="line"><span>Không đồng bộ: T = Σt_i + (n-1) x max t_i  (tầng 5,8,6,5 ; n=10: 24+72 = 96 ; đồng bộ 13 x 8 = 104)</span></span>
<span class="line"><span>Speedup(n) = n x k/(k+n-1) → k ; k = 5: n=3 → 2.14 ; n=10 → 3.57 ; n=100 → 4.81 ; đề ôn: 100 tác vụ,</span></span>
<span class="line"><span>  6 tầng, 2 ns → (6+100-1) x 2 = 210 ns</span></span>
<span class="line"><span>Speedup = (CPI_ko x T_ko)/(CPI_pipe x T_pipe) ; CPI_pipe = 1 + S_dữ_liệu + S_cấu_trúc + S_điều_khiển</span></span>
<span class="line"><span>Chu kỳ = n + 4 + #stall (kiểm: ≥ n+4) ; thanh ghi GHI nửa đầu, ĐỌC nửa sau chu kỳ</span></span>
<span class="line"><span>Hazard: cấu trúc | dữ liệu: RAW (thật) ; WAR, WAW (tên, KHÔNG xảy ra khi theo thứ tự) ; RAR không</span></span>
<span class="line"><span>  | điều khiển (nhánh)</span></span>
<span class="line"><span>d = khoảng cách (liền kề = 1), tính từ lệnh ghi GẦN NHẤT ; stall = MAX theo cặp, KHÔNG cộng:</span></span>
<span class="line"><span>  KHÔNG fwd: ID_dùng ≥ WB_sinh → stall = max(0, 3-d)  (d=1: 2 ; d=2: 1)  [quy ước khác: 4-d]</span></span>
<span class="line"><span>  CÓ fwd: sinh là ALU: 0 ; sinh là lw: load-use d=1: 1 stall, d≥2: 0</span></span>
<span class="line"><span>  sw: DỮ LIỆU cần ở MEM (lw→sw dữ liệu: 0) ; CƠ SỞ địa chỉ cần ở EX (lw→sw cơ sở: 1 stall)</span></span>
<span class="line"><span>  nhánh giải quyết ở ID cần toán hạng ở ID: ALU liền kề +1 ; lw liền kề +2</span></span>
<span class="line"><span>Forwarding = PHẦN CỨNG (EX/MEM→EX, MEM/WB→EX) ; compiler: xếp lịch, delay slot, dự đoán TĨNH</span></span>
<span class="line"><span>Xếp lại lệnh: chỉ khi không RAW/WAR/WAW và bộ nhớ không trùng ; tối ưu ≥ n+4 ; chứng minh bằng DAG</span></span>
<span class="line"><span>7 lệnh đề ôn (lw,lw,add,sw,lw,add,sw): không fwd 19 ; fwd 13 ; xếp lại 12 (nếu không trùng địa chỉ)</span></span>
<span class="line"><span>Nhánh: bp = tầng giải quyết - 1 (MEM 3 ; EX 2 ; ID 1) ; f_b = nhánh/TỔNG lệnh ; t = tỉ lệ nhảy</span></span>
<span class="line"><span>  gốc: so sánh ở EX, chọn PC ở MEM → bp = 3 ; cải tiến (zero-test + adder đích ở ID) → bp = 1</span></span>
<span class="line"><span>  f_b = .3: CPI = 1 + .3 x 3 = 1.9 (bp 3) ; 1 + .3 x 1 = 1.3 (bp 1)</span></span>
<span class="line"><span>  stall/lệnh: stall = f_b x bp ; not-taken = f_b x t x bp ; taken (ID) = f_b x 1</span></span>
<span class="line"><span>  delayed = f_b x (1 - tỉ lệ khe hữu ích) ; khe LUÔN chạy ; MIPS 1 khe ; không dời lệnh mà nhánh đọc</span></span>
<span class="line"><span>  khe lấy từ: trước nhánh (luôn lợi) | đích (an toàn khi KHÔNG nhảy) | rơi xuống (an toàn khi nhảy)</span></span>
<span class="line"><span>Ví dụ: 20% nhánh, khe lấp 75%: CPI = 1 + .2 x .25 = 1.05 ; load 30%, 25% trong đó load-use: +0.075</span></span>
<span class="line"><span>Interlock load-use: ID/EX.MemRead &amp; ID/EX.rt ∈ {IF/ID.rs, rt} → giữ PC và IF/ID, chèn bubble vào EX</span></span>
<span class="line"><span>Forwarding: RegWrite &amp; rd ≠ 0 &amp; rd = ID/EX.rs|rt ; ưu tiên EX/MEM (mới nhất) trước MEM/WB</span></span>
<span class="line"><span>Mẫu bảng: IF STALL.. ID EX MEM WB (B09: IF ID STALL..; cùng cột EX) ; #STALL = chu kỳ-(n+4)</span></span>
<span class="line"><span>  5 lệnh slide 77: 13 không fwd, 9 có fwd</span></span>
<span class="line"><span>SPIM: text 0x00400000 ; data 0x10010000 ; nop = 0x00000000 = sll $0,$0,0</span></span>
<span class="line"><span>  $sp đầu: bài dùng 0x7FFFEFFC (quy ước MARS) ; SPIM tuỳ môi trường (ảnh SPIM: 0x7FFFF9FC)</span></span>
<span class="line"><span>== TRẮC NGHIỆM: HỎI → CHỌN (FR = Final Review ; LMS = đề mẫu ; LMS xáo phương án: nhớ NỘI DUNG) ==</span></span>
<span class="line"><span>Cách làm: khoanh NOT/FALSE trước ; &quot;All the above&quot; chỉ khi TỪNG ý đúng ; số trong đề có thể bị ĐỔI</span></span>
<span class="line"><span>  &quot;None of the above&quot;: khi số tính ra không có ; slide khác sách → chọn theo SLIDE/LMS</span></span>
<span class="line"><span>T_clk ← tổ chức, IMPLEMENTATION TECHNOLOGY (LMS) ; IC ← CT, compiler, ISA ; CPI ← + tổ chức</span></span>
<span class="line"><span>&quot;Performance measured by&quot; (FR, CHƯA CHẮC): series chọn Throughput ; (d) All nếu theo tiêu đề slide</span></span>
<span class="line"><span>MIPS (kiến trúc) = register/register ; NOT A = A NOR 0 (A XOR 0 = A ; A NAND 0 = toàn bit 1)</span></span>
<span class="line"><span>lui 0x1234 ; addi 0x5678 → 0x12345678 (bit15 = 0) ; x86 = little: MSB ở địa chỉ CAO của word</span></span>
<span class="line"><span>A = B + C (B $S2, C $S3) → ADD $S1,$S2,$S3 (đích đứng ĐẦU) ; HI/LO giữ kết quả NHÂN/CHIA</span></span>
<span class="line"><span>RISC: NHIỀU lệnh hơn CISC (câu SAI: &quot;RISC ít lệnh hơn&quot;) ; dài cố định ; ít chế độ đ/c ; dễ pipeline</span></span>
<span class="line"><span>RAR KHÔNG là hazard ; kỹ thuật COMPILER giảm hazard KHÔNG gồm forwarding (phần cứng)</span></span>
<span class="line"><span>Speedup pipeline bị giảm do (All): đổ đầy và xả pipeline ; hazard ; các tầng KHÔNG đều</span></span>
<span class="line"><span>FR hình 5 tầng 5,4,5,10,4 ns: 3 lệnh = 28 + 2 x 10 = 48 ns ; lệnh 4 STALL 15 ns (= 3 x (10-5))</span></span>
<span class="line"><span>== BẪY (đọc lần cuối) ==</span></span>
<span class="line"><span>  chiều &quot;nhanh hơn&quot; ; F theo THỜI GIAN GỐC ; đơn vị ns/chu kỳ ; CPI trên TỔNG lệnh ; n+4 là cận dưới</span></span>
<span class="line"><span>  PC+4 (không phải PC) ; offset đếm WORD ; lb mở rộng dấu ; sw cơ sở/dữ liệu ; không nhân speedup</span></span></code></pre></div>`,2)])])}const u=s(i,[["render",e]]);export{g as __pageData,u as default};
