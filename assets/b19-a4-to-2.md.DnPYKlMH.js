import{_ as s,o as a,c as p,ag as l}from"./chunks/framework.D3Lf6bF1.js";const r=JSON.parse('{"title":"B19 — Tờ A4 số 2 (tệp in được)","description":"","frontmatter":{"series":1,"author":"sonet 5.5 extra","lesson":"B19","title":"B19 — Tờ A4 số 2 (tệp in được)","language":"vi","type":"lesson","status":"draft","duration_hours":0,"priority":"P1","prerequisites":["B03","B04","B05","B06","B07","B08","B09","B10","B11","B12","B13","B14","B15","B16","B17","B18"],"outcomes":["LO1","LO2","LO3","LO4","LO5","LO6","LO7"],"updated":"2026-12-14T00:00:00.000Z"},"headers":[],"relativePath":"b19-a4-to-2.md","filePath":"b19-a4-to-2.md"}'),i={name:"b19-a4-to-2.md"};function c(t,n,e,h,g,o){return a(),p("div",null,[...n[0]||(n[0]=[l(`<div class="a4-dl"><p><strong>Bản in đẹp:</strong> <a href="/advanced-system-architecture-vi/pdf/b19-a4-hai-to.pdf" download>tải PDF hai tờ A4</a> (4 trang, in hai mặt = 2 tờ; dàn ba cột, cùng nội dung với trang này). Trang này là bản chữ thuần để đọc nhanh và tìm kiếm.</p></div><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>A4 SỐ 2 | CACHE - BỘ NHỚ ẢO - ILP - ĐA XỬ LÝ - COHERENCE   (ký hiệu: xem đầu tờ 1)</span></span>
<span class="line"><span>== CACHE ==</span></span>
<span class="line"><span>C = dung lượng (byte) ; B = byte/line ; W = số đường ; Nb = số bit địa chỉ ; L = C/B = số line</span></span>
<span class="line"><span>nset = L/W = C/(B x W) ; oc = log2 B ; ic = log2 nset ; tg = Nb - ic - oc = Nb - log2(C/W)</span></span>
<span class="line"><span>DM: W = 1 ; FA: W = L, nset = 1, ic = 0 ; gấp đôi số đường: ic-1, tg+1 ; &quot;n đường&quot; ≠ &quot;n set&quot;</span></span>
<span class="line"><span>block = addr &gt;&gt; oc ; set = block mod nset ; hai địa chỉ cách nhau bội của C/W → cùng set (xung đột)</span></span>
<span class="line"><span>hit &lt;=&gt; valid = 1 VÀ tag trùng ; sau reset valid = 0 → lần đầu mỗi block đều miss</span></span>
<span class="line"><span>bit/line = 8B + tg + 1 (valid) [+ 1 dirty nếu write-back] ; tổng = L x bit/line ;</span></span>
<span class="line"><span>  thêm % = (tg+1[+1])/(8B)</span></span>
<span class="line"><span>Đề ôn: 8 KB, 2 đường, B = 16, Nb = 32 → oc 4, ic 8, tg 20 ; 76 800 bit (WB) ; 5 địa chỉ → 3 miss</span></span>
<span class="line"><span>Thay block (chỉ khi MISS và set ĐẦY ; DM không cần ; mỗi set riêng ; đường trống điền trước):</span></span>
<span class="line"><span>  FIFO: đuổi nạp sớm nhất ; hit KHÔNG đổi | LRU: đuổi dùng lâu nhất ; MỌI hit làm MRU (quên = FIFO)</span></span>
<span class="line"><span>  Clock: R mỗi đường + kim ; hit: R = 1 ; kim chỉ đi khi nạp ;</span></span>
<span class="line"><span>    nạp R = 0 (C0) hoặc R = 1 (C1): GHI QUY ƯỚC</span></span>
<span class="line"><span>  Tree-LRU: W-1 bit ; truy cập đường x: bit trên đường gốc→x đặt CHỈ RA XA x ; 2 đường = LRU</span></span>
<span class="line"><span>  OPT: đuổi block dùng lại XA NHẤT ; LRU, OPT là thuật toán ngăn xếp (không Belady)</span></span>
<span class="line"><span>Ghi: hit: WT ghi cả cache và RAM ; WB chỉ cache, dirty = 1 | miss: WA nạp rồi ghi ; NWA chỉ ghi RAM</span></span>
<span class="line"><span>  thay block dirty → ghi lại CẢ block ; WT không ghi lại ; hay dùng: WT+NWA và WB+WA</span></span>
<span class="line"><span>  WB+WA tốn ít từ hơn WT+NWA khi nw &gt; 2 x Bw (nw lần ghi/block ; WB: nạp Bw + ghi lại Bw)</span></span>
<span class="line"><span>3C: lần đầu = compulsory ; FA-LRU cùng số line cũng miss = capacity ; còn lại = conflict</span></span>
<span class="line"><span>  dung lượng ↑: capacity↓, HT↑ | đường ↑: conflict↓, HT↑</span></span>
<span class="line"><span>    | block ↑: compulsory↓, conflict↑, MP↑ (chữ U)</span></span>
<span class="line"><span>  nhiều đường ≠ luôn ít miss hơn (vòng 5 block / 4 line: DM 9, 2 đường 11, FA 15)</span></span>
<span class="line"><span>AMAT = HT + MR x MP ; miss tốn HT + MP ; ns ↔ chu kỳ: x f(GHz) ; HR + MR = 1</span></span>
<span class="line"><span>stall/lệnh = acc x MR x MP (acc = 1 + #ld/st mỗi lệnh) ; CPI = CPI_exec + stall ;</span></span>
<span class="line"><span>  KHÔNG cộng AMAT vào CPI ; tách I/D: stall = MR_I x MP + (acc-1) x MR_D x MP</span></span>
<span class="line"><span>Local = miss_k / truy cập TỚI Lk ; Global = miss_k / MỌI truy cập ; G2 = MR1 x Local2 ;</span></span>
<span class="line"><span>  G3 = G2 x Local3</span></span>
<span class="line"><span>AMAT 3 tầng = HT1 + G1 x HT2 + G2 x HT3 + G3 x MP_DRAM = HT1 + MR1 [HT2 + Local2</span></span>
<span class="line"><span>  (HT3 + Local3 x MP_DRAM)]</span></span>
<span class="line"><span>Hai cache: so AMAT, không so MR ; VIPT không alias: ic + oc ≤ ov &lt;=&gt; C/W ≤ trang ; L2 giảm MP của L1</span></span>
<span class="line"><span>Inclusive L1 ⊆ L2 | exclusive: 1 bản / 1 tầng | NINE: không ép buộc</span></span>
<span class="line"><span>== BỘ NHỚ ẢO ==</span></span>
<span class="line"><span>VPN = Nv - ov ; PFN = Np - ov ; số mục bảng = 2^VPN (KHÔNG phụ thuộc RAM) ; số khung = RAM/trang</span></span>
<span class="line"><span>PA = (PFN &lt;&lt; ov) | offset ; địa chỉ PTE = PTBR + VPN x e ; PTE: PFN|valid|dirty|ref|quyền</span></span>
<span class="line"><span>Bảng 1 cấp = 2^VPN x e: 32 bit / 4 KB / 4 B = 4 MiB ; 48 bit / 4 KB / 8 B = 512 GiB</span></span>
<span class="line"><span>Nhiều cấp: m = log2(P/e) bit/cấp ; lv = ceil(VPN/m) ; mỗi bảng VỪA MỘT TRANG ; 10+10+12 (e=4) ;</span></span>
<span class="line"><span>  9/cấp (e=8)</span></span>
<span class="line"><span>  bộ nhớ = (1 + số bảng cấp dưới được dùng) x P ; vùng vắt ranh giới 4 MiB tốn thêm một bảng</span></span>
<span class="line"><span>Truy cập DRAM chưa có TLB: đọc dữ liệu = lv + 1 ; lệnh lw = 2 (lv + 1) (lấy lệnh + dữ liệu)</span></span>
<span class="line"><span>TLB hit: t_tlb + t_mem | TLB miss, trang có mặt: t_tlb + (lv+1) t_mem (KHÔNG phải page fault)</span></span>
<span class="line"><span>  EAT = t_tlb + t_mem + (1-h_tlb) x lv x t_mem ; không TLB: (lv+1) x t_mem ; reach = #mục x trang</span></span>
<span class="line"><span>  có fault: EAT = (1-pf) x EAT0 + pf x T_PF ≈ EAT0 + pf x T_fault ; ms → ns: x 10^6 ;</span></span>
<span class="line"><span>    T_PF = cả lượt bị fault ; AMAT_VM = T_mem + (1-h_ram) x T_disk</span></span>
<span class="line"><span>  page fault ⇒ đã TLB miss ; TLB hit ⇒ không fault ; context switch: flush TLB hoặc ASID ;</span></span>
<span class="line"><span>    đổi PTE → vô hiệu mục TLB</span></span>
<span class="line"><span>Page fault: ngoại lệ → OS: khung trống? (không: nạn nhân; DIRTY → ghi đĩa trước) → đọc trang</span></span>
<span class="line"><span>  → sửa PTE → làm lại</span></span>
<span class="line"><span>  thao tác đĩa = 1 + [nạn nhân dirty] ; VM dùng WRITE-BACK ;</span></span>
<span class="line"><span>    COW: ghi → lỗi bảo vệ → chép trong RAM (không đĩa)</span></span>
<span class="line"><span>Thay trang (khung trống ban đầu: fault BẮT BUỘC): FIFO | LRU (hit cập nhật) | Clock (C0/C1) | OPT</span></span>
<span class="line"><span>  Belady: CHỈ FIFO, Clock (1 2 3 4 1 2 5 1 2 3 4 5: FIFO 3 khung 9, 4 khung 10)</span></span>
<span class="line"><span>  đề ôn 1 2 1 1 3 2 1 4 3 1 1 2 4 1 5 6 2 1 (3 khung): FIFO 9, LRU 11, OPT 7, Clock C0 12 / C1 9</span></span>
<span class="line"><span>Phân đoạn (s,d): d &lt; limit ? PA = base + d : bẫy ; phân mảnh NGOÀI ;</span></span>
<span class="line"><span>  phân trang: phân mảnh TRONG, không limit</span></span>
<span class="line"><span>  (s,p,d): d &lt; limit → PTE của đoạn → PFN x trang + offset ;</span></span>
<span class="line"><span>    page fault ≠ lỗi bảo vệ ≠ ngoài giới hạn đoạn</span></span>
<span class="line"><span>== ILP ==</span></span>
<span class="line"><span>RAW (thật): J đọc cái I ghi (lệnh ghi GẦN NHẤT) | WAR: J ghi cái I đọc | WAW: cùng ghi | RAR: KHÔNG</span></span>
<span class="line"><span>Đổi tên thanh ghi loại WAR và WAW ; KHÔNG loại RAW, điều khiển, cấu trúc ; sau đó T = đường găng RAW</span></span>
<span class="line"><span>Superscalar w-issue: T = (k-1 + ceil(n/w)) x t ; CPI lý tưởng = 1/w ; IPC = 1/CPI ;</span></span>
<span class="line"><span>  vẫn chịu RAW, nhánh, cấu trúc</span></span>
<span class="line"><span>Superpipeline: nhiều tầng hơn, chu kỳ = t/q + o (q = hệ số chia tầng), 1 lệnh/chu kỳ,</span></span>
<span class="line"><span>  penalty nhánh tăng</span></span>
<span class="line"><span>Phát lệnh / hoàn thành: in+in: không WAR/WAW | in+ooo: WAW | ooo+ooo: WAW + WAR | ooo+in: cần ROB</span></span>
<span class="line"><span>  Đề mẫu LMS câu 22: &quot;out-of-order completion can generate&quot; → chọn &quot;Both WAW and WAR&quot;</span></span>
<span class="line"><span>  scoreboard: WAW → chặn phát ; WAR → hoãn ghi ; ngoại lệ chính xác cần ROB ; cửa sổ cỡ 1 = in-order</span></span>
<span class="line"><span>Lập bảng 2-issue (quy ước B16): D rồi E ; RAW bypass: E_đầu_dùng ≥ E_cuối_sinh + 1 ;</span></span>
<span class="line"><span>  tối đa 2 W/chu kỳ ; NÊU QUY ƯỚC</span></span>
<span class="line"><span>VLIW: NOP = bó x khe - thao tác ; compiler lập lịch ; KHÔNG tương thích nhị phân ;</span></span>
<span class="line"><span>  cache miss đứng cả bó</span></span>
<span class="line"><span>  mã VLIW = bó x bit/bó ; Superscalar: động, chạy mã cũ | VLIW: tĩnh, phải dịch lại ;</span></span>
<span class="line"><span>    IA-64: bó 128 bit = 3 x 41 + 5</span></span>
<span class="line"><span>== ĐA XỬ LÝ - ĐỒNG BỘ ==</span></span>
<span class="line"><span>Flynn: SISD | SIMD (vector, GPU) | MISD (hầu như không dùng) | MIMD (đa lõi, cụm) ;</span></span>
<span class="line"><span>  song song ⇒ đồng thời</span></span>
<span class="line"><span>UMA/SMP: trễ đều, một bus, snoopy ~4-8 lõi | NUMA: bộ nhớ theo nút, cục bộ &lt; từ xa, directory | MPI</span></span>
<span class="line"><span>Đa luồng HW: thô (đổi khi miss L2/L3) | mịn (đổi mỗi chu kỳ) | SMT (nhiều luồng/chu kỳ, cần OoO)</span></span>
<span class="line"><span>Nguyên thủy: TAS | swap | fetch&amp;add | CAS | LL/SC (HAI lệnh ; sc thất bại nếu dòng bị ghi xen)</span></span>
<span class="line"><span>TAS: ghi mỗi vòng (BusRdX) | TTAS: quay bằng đọc (BusRd rồi hit) ; backoff ;</span></span>
<span class="line"><span>  LL/SC: Σ(2i+1) = n^2 + 2n (n=10: 120)</span></span>
<span class="line"><span>Barrier tập trung dùng lại KHÔNG đảo sense → deadlock ; sense reversing: ls = !ls ; release = ls</span></span>
<span class="line"><span>Nhất quán: SC | TSO (nới W→R ; x86) | PSO | weak ; Dekker (0,0): có ở TSO/PSO/weak, không ở SC</span></span>
<span class="line"><span>Amdahl đa lõi: SU(p) = 1/((1-F) + F/p + a x p) ; p* = sqrt(F/a) ; quá p* thì chậm đi</span></span>
<span class="line"><span>  F = .9, a = .001: p* = 30, SU = 6.25 (trần 10 chỉ khi a = 0) ; barrier cây giảm a</span></span>
<span class="line"><span>== COHERENCE (write-invalidate, write-back + write-allocate) ==</span></span>
<span class="line"><span>Coherence: MỘT địa chỉ (ghi được tuần tự hoá) ; consistency: thứ tự giữa các địa chỉ khác nhau</span></span>
<span class="line"><span>Đếm giao dịch bus = BusRd + BusRdX + BusUpgr + BusWB ; Flush đếm RIÊNG (theo đề nếu khác)</span></span>
<span class="line"><span>MSI | PrRd    | PrWr      | Z        | snoop BusRd | BusRdX     | BusUpgr</span></span>
<span class="line"><span> I  | BusRd→S  | BusRdX→M  | -        | -           | -          | -</span></span>
<span class="line"><span> S  | hit      | BusUpgr→M | →I       | S           | →I         | →I</span></span>
<span class="line"><span> M  | hit      | hit       | BusWB→I  | →S + Flush  | →I + Flush | (không có)</span></span>
<span class="line"><span>MESI thêm E: I --PrRd--&gt; E nếu không ai có (shared=0), S nếu có ; E --PrWr--&gt; M KHÔNG BUS ; Z im</span></span>
<span class="line"><span>  E: BusRd → S ; BusRdX → I ; E = bản duy nhất SẠCH ; M = bản duy nhất BẨN ;</span></span>
<span class="line"><span>    MESI = MSI - (#ghi vào dòng E)</span></span>
<span class="line"><span>  bất biến: M hoặc E ⇒ mọi cache khác là I ; S ⇒ cache khác là S hoặc I ; ghi trượt → M, khác → I</span></span>
<span class="line"><span>Directory (có InvAck, dữ liệu qua Dir): đọc trượt U/S 2 ; M 4 | ghi trượt U 2 ; S 2+2sh ;</span></span>
<span class="line"><span>  M 4 | ghi vào S 2+2sh</span></span>
<span class="line"><span>  thay M: 1 ; hit: 0 ; không InvAck: 2+sh ;</span></span>
<span class="line"><span>    snoopy: broadcast, ít lõi | directory: điểm-điểm, nhiều lõi</span></span>
<span class="line"><span>False sharing: biến KHÁC, CÙNG dòng: T lõi ghi xen kẽ N vòng = T x N BusRdX ; padding = T</span></span>
<span class="line"><span>== TRẮC NGHIỆM: HỎI → CHỌN (tiếp tờ 1) ==</span></span>
<span class="line"><span>Đuổi/nạp block = REPLACEMENT algorithm ; L2 giảm MISS PENALTY của L1 (không MR, không HT)</span></span>
<span class="line"><span>&quot;In virtual memory&quot; → All: CT lớn hơn RAM ; cùng đ/c ở 2 CT khác nhau ; A[n], A[n+1] không cần liền</span></span>
<span class="line"><span>Địa chỉ CPU phát ra = LOGICAL address ; bảng trang chứa PHYSICAL PAGE ADDRESS (PFN), không dữ liệu</span></span>
<span class="line"><span>Đọc dữ liệu (phân trang) = 1 VIRTUAL address lookup + 1 PHYSICAL data reading</span></span>
<span class="line"><span>Page fault = exception báo PAGE-TABLE miss (không phải cache miss)</span></span>
<span class="line"><span>TLB: tăng tốc DỊCH đ/c ảo → vật lý (KHÔNG &quot;All&quot;: TLB không tăng tốc đĩa)</span></span>
<span class="line"><span>TLB miss → page fault CÓ THỂ xảy ra hoặc không ; FIFO đuổi trang CŨ NHẤT ; &quot;lâu không dùng&quot; = LRU</span></span>
<span class="line"><span>Superscalar (All): nhiều lệnh/chu kỳ vào nhiều đơn vị ; tăng thông lượng ; khai thác ILP trong 1 CPU</span></span>
<span class="line"><span>Renaming gỡ WAR + WAW ; VLIW: COMPILER lập lịch (không dò hazard động ; mã TO ; kém tương thích)</span></span>
<span class="line"><span>LMS: 1 LW R1,0(R2) ; 2 SUB R4,R1,R5 ; 3 AND R1,R4,R5 (&quot;j to i&quot; = j phụ thuộc i)</span></span>
<span class="line"><span>  RAW 2→1 R1 ; RAW 3→2 R4 ; WAR 3→2 R1 ; WAW 3→1 R1 ; câu SAI: &quot;Output-dependency 3 to 2, R4&quot;</span></span>
<span class="line"><span>MESI: E để TRÁNH giao dịch bus thứ 2 khi CT đơn luồng ghi dòng nó vừa đọc (E → M không bus)</span></span>
<span class="line"><span>SMT: TLP + ILP ; SMP &quot;sometimes known as&quot; UMA ; Flynn ít dùng: MISD</span></span>
<span class="line"><span>== SUPERSCALAR I1-I6 (slide Part_2/10 ; LMS câu 31-34 ; 3 tầng IF EX WB) ==</span></span>
<span class="line"><span>I1 ADDF R12,R13,R14 (FP, EX 2 chu kỳ) | I2 ADD R1,R8,R9 | I3 MUL R4,R2,R3 | I4 MUL R5,R6,R7</span></span>
<span class="line"><span>I5 ADD R10,R5,R7 (RAW ← I4) | I6 ADD R11,R2,R3 ; giải mã 2 lệnh, ghi 2 kết quả mỗi chu kỳ</span></span>
<span class="line"><span>3 đơn vị: cộng nguyên, nhân nguyên, cộng FP → I3/I4 tranh bộ nhân ; I5/I6 tranh bộ cộng nguyên</span></span>
<span class="line"><span>in-order issue + in-order compl = 8 | in-order + out-of-order = 7 | ooo + ooo = 6 (I6 chạy trước I5)</span></span>
<span class="line"><span>câu SAI: &quot;I1, I2 &amp; I5 use the same adder unit&quot; (I1 dùng bộ FP) ; có ROB thì 7: KHI THI DÙNG 8/7/6</span></span>
<span class="line"><span>== BẪY (đọc lần cuối) ==</span></span>
<span class="line"><span>  Local so với Global ; ms ↔ ns ; PTE theo e ; số truy cập lv+1 ; Clock: ghi C0/C1 ;</span></span>
<span class="line"><span>    LRU cập nhật khi hit</span></span>
<span class="line"><span>  fault bắt buộc khi khung trống ; WB: dirty ghi lại cả block ; RAW theo lệnh ghi gần nhất ;</span></span>
<span class="line"><span>    đếm Flush riêng</span></span></code></pre></div>`,2)])])}const d=s(i,[["render",c]]);export{r as __pageData,d as default};
